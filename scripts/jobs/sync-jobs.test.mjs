import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, cp, readFile, writeFile, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import {
  COLUMNS,
  LANGS,
  TRANSLATABLE,
  ROOT,
  parseCSV,
  encodeCSV,
  validateCSV,
  syncJobs,
  readData,
  parseLiteral,
  POSTING_DATES,
} from './sync-jobs.mjs';

const csv = (rows) =>
  encodeCSV([
    COLUMNS,
    ...rows.map((row) => COLUMNS.map((key) => row[key] ?? '')),
  ]);
// Controlled inputs keep sync behavior tests independent of the live Sheet
// and of the historical seed exports.
const seeds = Object.fromEntries(
  ['US', 'UAE', 'JP'].map((region) => [
    region,
    csv(
      [1, 2, 3].map((id) => ({
        id: region === 'US' ? String(id) : `${region.toLowerCase()}-role-${id}`,
        status: 'open',
        title: `Fixture role ${id}`,
        detail_title: `Fixture role ${id}`,
        category: 'Fixture category',
        location: 'Remote',
        commitment: 'Flexible hours',
        summary: `Fixture description ${id}`,
        responsibilities: 'Help the team',
        qualifications: 'Relevant experience',
        desired_skills: 'Collaboration',
        questions: 'Contact hr@virufy.org',
      }))
    ),
  ])
);
const seed = seeds.US;
const sync = (us, root) => syncJobs({ ...seeds, US: us }, root);
async function fixture(t) {
  const root = await mkdtemp(resolve(ROOT, 'scripts/jobs/.test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(resolve(root, 'scripts/jobs'), { recursive: true });
  for (const lang of ['en', 'ja', 'es', 'ar']) {
    await mkdir(resolve(root, `app/i18n/${lang}`), { recursive: true });
    for (const name of ['jobListing', 'jobDetails']) {
      await cp(
        resolve(ROOT, `app/i18n/${lang}/${name}.ts`),
        resolve(root, `app/i18n/${lang}/${name}.ts`)
      );
    }
  }
  // Build a controlled baseline even after the live Sheet changes repository data.
  await sync(seed, root);
  for (const lang of ['ja', 'es', 'ar']) {
    for (const name of ['jobListing', 'jobDetails']) {
      const path = resolve(root, `app/i18n/${lang}/${name}.ts`);
      const source = await readFile(path, 'utf8');
      await writeFile(path, source.replaceAll('Fixture', `${lang} fixture`));
    }
  }
  await writeFile(
    resolve(root, 'scripts/jobs/TRANSLATION_TODO.md'),
    '# Translation TODO\n\nNo roles need translation.\n'
  );
  return root;
}
async function snapshot(root) {
  const files = {};
  for (const lang of ['en', 'ja', 'es', 'ar']) {
    for (const name of ['jobListing', 'jobDetails']) {
      const path = `app/i18n/${lang}/${name}.ts`;
      files[path] = await readFile(resolve(root, path), 'utf8');
    }
  }
  return files;
}

test('RFC 4180 commas, quotes, multiline cells, BOM and trailing empty fields', () => {
  assert.deepEqual(
    parseCSV(
      '\uFEFFa,b,c\r\n"hello, world","a""b","line1\r\nline2"\r\nx,y,\r\n'
    ),
    [
      ['a', 'b', 'c'],
      ['hello, world', 'a"b', 'line1\r\nline2'],
      ['x', 'y', ''],
    ]
  );
  assert.deepEqual(parseCSV('""'), [['']]);
  assert.deepEqual(parseCSV('a,b\n1,2'), [
    ['a', 'b'],
    ['1', '2'],
  ]);
  for (const malformed of ['"unfinished', 'a"b,c', '"a"oops,b']) {
    assert.throws(() => parseCSV(malformed));
  }
});

test('validation rejects schema, IDs, empty titles, status, lengths and scripts', () => {
  const rows = validateCSV(seed);
  for (const patch of [
    { id: 'abc' },
    { id: '0' },
    { id: '01' },
    { id: '1.5' },
    { title: ' ' },
    { detail_title: '' },
    { category: '' },
    { status: 'pending' },
    { title: 'x'.repeat(301) },
    { summary: 'x'.repeat(20001) },
    { summary: '<b>test</b>' },
    { summary: '<script>alert(1)</script>' },
    { summary: 'javascript:alert(1)' },
    { summary: 'document.cookie' },
    { summary: 'onerror=alert(1)' },
    { responsibilities: 'one |  | three' },
  ])
    assert.throws(() => validateCSV(csv([{ ...rows[0], ...patch }])));
  assert.throws(() => validateCSV(csv([rows[0], rows[0]])));
  assert.throws(() => validateCSV('id,title\n1,role\n'));
  assert.throws(() => validateCSV(encodeCSV([COLUMNS])));
  assert.throws(() => validateCSV(encodeCSV([[...COLUMNS, 'title']])));
  assert.throws(() => validateCSV(seed + 'bad,row\n'));
});

test('fixture round trip leaves all eight data files byte-identical', async (t) => {
  const root = await fixture(t);
  const before = await snapshot(root);
  assert.equal(
    await sync(seed, root),
    Object.entries(seeds).flatMap(([region, input]) =>
      validateCSV(input, region).filter((row) => row.status === 'open')
    ).length
  );
  assert.deepEqual(await snapshot(root), before);
  assert.match(
    await readFile(resolve(root, 'scripts/jobs/TRANSLATION_TODO.md'), 'utf8'),
    /No roles/
  );
});

test('invalid input changes nothing, even after valid rows', async (t) => {
  const root = await fixture(t);
  await sync(seed, root);
  const before = await snapshot(root);
  const todo = await readFile(
    resolve(root, 'scripts/jobs/TRANSLATION_TODO.md'),
    'utf8'
  );
  await assert.rejects(sync(seed + 'bad,row\n', root));
  assert.deepEqual(await snapshot(root), before);
  assert.equal(
    await readFile(resolve(root, 'scripts/jobs/TRANSLATION_TODO.md'), 'utf8'),
    todo
  );
});

test('closed roles disappear; changed/new roles fall back; sync is deterministic', async (t) => {
  const root = await fixture(t);
  const rows = validateCSV(seed);
  const unchanged = rows.find((row) => row.id === '2');
  const oldJa = (await readData(root, 'ja', 'jobDetails')).data[unchanged.id];
  rows.find((row) => row.id === '1').status = 'closed';
  rows.find((row) => row.id === '3').summary =
    "An updated description with 'quotes' and a newline\nsecond line";
  rows.push({
    ...rows[0],
    id: '99',
    status: 'open',
    title: 'New role',
    detail_title: 'New role',
  });
  const input = csv(rows);
  await sync(input, root);
  for (const lang of ['en', 'ja', 'es', 'ar']) {
    const details = (await readData(root, lang, 'jobDetails')).data;
    const listing = (await readData(root, lang, 'jobListing')).data;
    assert.equal(details['1'], undefined);
    assert.ok(
      !listing.jobList.flatMap((g) => g.positions).some((p) => p.id === 1)
    );
    assert.equal(
      details['3'].description,
      rows.find((row) => row.id === '3').summary
    );
    assert.equal(details['99'].title, 'New role');
  }
  assert.deepEqual((await readData(root, 'ja', 'jobDetails')).data['2'], oldJa);
  const before = await snapshot(root);
  const todo = await readFile(
    resolve(root, 'scripts/jobs/TRANSLATION_TODO.md'),
    'utf8'
  );
  assert.match(todo, /- 3:/);
  assert.match(todo, /- 99:/);
  assert.doesNotMatch(todo, /- 2:/);
  await sync(input, root);
  assert.deepEqual(await snapshot(root), before);
  assert.equal(
    await readFile(resolve(root, 'scripts/jobs/TRANSLATION_TODO.md'), 'utf8'),
    todo
  );
  await sync(csv(rows.map((row) => ({ ...row, status: 'closed' }))), root);
  assert.ok(
    Object.values((await readData(root, 'en', 'jobDetails')).data).every(
      (role) => role.region !== 'US'
    )
  );
});

test('posting dates: kept while open, new roles dated today, closed roles dropped', async (t) => {
  const root = await fixture(t);
  const dates = async () =>
    JSON.parse(await readFile(resolve(root, POSTING_DATES), 'utf8'));
  await writeFile(
    resolve(root, POSTING_DATES),
    JSON.stringify({ 1: '2025-01-13', 2: '2025-06-19', gone: '2024-01-01' })
  );
  const rows = validateCSV(seed);
  rows.find((row) => row.id === '1').status = 'closed';
  rows.push({ ...rows[0], id: '99', status: 'open', title: 'New role', detail_title: 'New role' });
  await syncJobs({ ...seeds, US: csv(rows) }, root, { today: '2026-12-09' });
  const first = await dates();
  assert.equal(first['1'], undefined);
  assert.equal(first.gone, undefined);
  assert.equal(first['2'], '2025-06-19');
  assert.equal(first['3'], '2026-12-09');
  assert.equal(first['99'], '2026-12-09');
  assert.equal(first['uae-role-1'], '2026-12-09');
  const text = await readFile(resolve(root, POSTING_DATES), 'utf8');
  await syncJobs({ ...seeds, US: csv(rows) }, root, { today: '2026-12-10' });
  assert.equal(await readFile(resolve(root, POSTING_DATES), 'utf8'), text);
  rows.find((row) => row.id === '1').status = 'open';
  await syncJobs({ ...seeds, US: csv(rows) }, root, { today: '2026-12-11' });
  assert.equal((await dates())['1'], '2026-12-11');
  await assert.rejects(syncJobs({ ...seeds, US: csv(rows) }, root, { today: 'Dec 9' }));
});

test('every published role has a first-posted date', async () => {
  const english = (await readData(ROOT, 'en', 'jobDetails')).data;
  const dates = JSON.parse(await readFile(resolve(ROOT, POSTING_DATES), 'utf8'));
  for (const id of Object.keys(english)) {
    assert.match(dates[id] ?? '', /^\d{4}-\d{2}-\d{2}$/, `${id}: datePosted`);
  }
});

test('static routes use actual IDs, including gaps and no open roles', async () => {
  const page = await readFile(
    new URL('../../app/[lang]/join-us/[id]/page.tsx', import.meta.url),
    'utf8'
  );
  assert.match(page, /Object\.keys\(englishJobDetails\)/);
  assert.doesNotMatch(page, /NUM_JOB_OPENINGS/);
});

test('optional IDs and internal column, deterministic regional slugs', () => {
  const row = validateCSV(seed)[0];
  assert.equal(
    validateCSV(csv([{ ...row, id: '', title: 'A New Role!' }]), 'UAE')[0].id,
    'uae-a-new-role'
  );
  const columns = COLUMNS.filter(
    (key) => !['id', 'hiring_manager'].includes(key)
  );
  assert.match(
    validateCSV(encodeCSV([columns, columns.map((key) => row[key])]), 'JP')[0]
      .id,
    /^jp-/
  );
});

test('cross-region duplicate IDs and missing region fail without changes', async (t) => {
  const root = await fixture(t);
  const before = await snapshot(root);
  await assert.rejects(
    syncJobs({ ...seeds, UAE: seed }, root),
    /unique across/
  );
  await assert.rejects(syncJobs({ US: seed }, root), /three/);
  assert.deepEqual(await snapshot(root), before);
});

test('internal hiring managers never enter site files or TODO', async (t) => {
  const root = await fixture(t);
  const rows = validateCSV(seed).map((row) => ({
    ...row,
    hiring_manager: 'INTERNAL MANAGER ONLY',
  }));
  await sync(csv(rows), root);
  assert.ok(
    Object.values(await snapshot(root)).every(
      (source) => !source.includes('INTERNAL MANAGER ONLY')
    )
  );
  assert.doesNotMatch(
    await readFile(resolve(root, 'scripts/jobs/TRANSLATION_TODO.md'), 'utf8'),
    /INTERNAL MANAGER ONLY/
  );
});

test('English field matches reuse translations across regions and IDs', async (t) => {
  const root = await fixture(t);
  const rows = validateCSV(seeds.JP, 'JP');
  const source = validateCSV(seed).find((row) => row.id === '2');
  rows.push({ ...source, id: 'jp-copy', location: rows[0].location });
  const old = (await readData(root, 'ja', 'jobDetails')).data['2'];
  await syncJobs({ ...seeds, JP: csv(rows) }, root);
  assert.deepEqual((await readData(root, 'ja', 'jobDetails')).data['jp-copy'], {
    ...old,
    region: 'JP',
  });
});

test('per-language Sheet columns replace the English fallback', async (t) => {
  const root = await fixture(t);
  const localized = TRANSLATABLE.flatMap((key) =>
    LANGS.map((lang) => `${key}_${lang}`)
  );
  const columns = [...COLUMNS, ...localized];
  const rows = validateCSV(seed);
  const role = {
    ...rows[0],
    id: '77',
    title: 'Translated role',
    detail_title: 'Translated role (Volunteer)',
    summary: 'A new English summary',
    responsibilities: 'First task | Second task',
    title_ja: '翻訳済みの役割',
    summary_ja: '日本語の概要',
    responsibilities_ja: '最初のタスク | 二番目のタスク',
  };
  const input = encodeCSV([
    columns,
    ...[...rows, role].map((row) => columns.map((key) => row[key] ?? '')),
  ]);
  assert.throws(
    () => validateCSV(input.replace('title_ja', 'title_fr')),
    /invalid columns/
  );
  await sync(input, root);
  const ja = (await readData(root, 'ja', 'jobDetails')).data['77'];
  const jaListing = (await readData(root, 'ja', 'jobListing')).data;
  assert.equal(ja.description, '日本語の概要');
  assert.deepEqual(ja.responsibilities, ['最初のタスク', '二番目のタスク']);
  assert.equal(
    jaListing.jobList.flatMap((g) => g.positions).find((p) => p.id === 77)
      .title,
    '翻訳済みの役割'
  );
  // Blank cells fall back to English and keep the role on the TODO list.
  assert.equal(ja.title, 'Translated role (Volunteer)');
  const es = (await readData(root, 'es', 'jobDetails')).data['77'];
  assert.equal(es.description, 'A new English summary');
  const todo = await readFile(
    resolve(root, 'scripts/jobs/TRANSLATION_TODO.md'),
    'utf8'
  );
  assert.match(todo, /- 77:/);
  // Once every field has a translation in every language, the role leaves the TODO.
  const full = { ...role };
  for (const lang of LANGS) {
    for (const key of TRANSLATABLE)
      full[`${key}_${lang}`] = `${lang}:${role[key]}`;
  }
  await sync(
    encodeCSV([
      columns,
      ...[...rows, full].map((row) => columns.map((key) => row[key] ?? '')),
    ]),
    root
  );
  assert.doesNotMatch(
    await readFile(resolve(root, 'scripts/jobs/TRANSLATION_TODO.md'), 'utf8'),
    /- 77:/
  );
  assert.equal(
    (await readData(root, 'ar', 'jobDetails')).data['77'].description,
    'ar:A new English summary'
  );
});

test('published roles have unique IDs, titles, localized data and safe contact text', async () => {
  const todo = await readFile(
    resolve(ROOT, 'scripts/jobs/TRANSLATION_TODO.md'),
    'utf8'
  );
  const pending = new Set(
    [...todo.matchAll(/^- ([a-z0-9-]+):/gm)].map((match) => match[1])
  );
  const english = (await readData(ROOT, 'en', 'jobDetails')).data;
  const englishIds = Object.keys(english).sort();
  const nonempty = (value, label) => {
    assert.equal(typeof value, 'string', label);
    assert.ok(value.trim(), label);
  };
  for (const lang of ['en', 'ja', 'es', 'ar']) {
    const listing = (await readData(ROOT, lang, 'jobListing')).data;
    const details = (await readData(ROOT, lang, 'jobDetails')).data;
    assert.ok(Array.isArray(listing.jobList));
    const positions = listing.jobList.flatMap((group) => {
      nonempty(group.category, `${lang}: category`);
      assert.ok(Array.isArray(group.positions));
      return group.positions;
    });
    const ids = positions.map((position) => String(position.id));
    assert.equal(
      new Set(ids).size,
      ids.length,
      `${lang}: duplicate listing IDs`
    );
    assert.deepEqual(
      ids.slice().sort(),
      Object.keys(details).sort(),
      `${lang}: listing/detail IDs`
    );
    assert.deepEqual(
      ids.slice().sort(),
      englishIds,
      `${lang}: missing localized roles`
    );
    for (const position of positions) {
      const id = String(position.id);
      assert.match(id, /^(?:[1-9]\d*|[a-z][a-z0-9]*(?:-[a-z0-9]+)+)$/);
      nonempty(position.title, `${lang}/${id}: listing title`);
      const detail = details[id];
      nonempty(detail.title, `${lang}/${id}: detail title`);
      assert.equal(typeof detail.description, 'string');
      for (const key of [
        'hours',
        'responsibilities',
        'minQualifications',
        'desiredSkills',
        'questions',
      ]) {
        assert.ok(Array.isArray(detail[key]), `${lang}/${id}: ${key}`);
        for (const item of detail[key])
          nonempty(item, `${lang}/${id}: ${key} item`);
      }
      // A whole English role in a non-English locale must be tracked for review.
      // Individual shared terms (e.g. titles and contact addresses) can be valid translations.
      if (lang !== 'en' && isDeepStrictEqual(detail, english[id])) {
        assert.ok(
          pending.has(id),
          `${lang}/${id}: English fallback missing from TRANSLATION_TODO.md`
        );
      }
    }
    for (const data of [listing, details]) {
      const emails =
        JSON.stringify(data).match(
          /[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+/gi
        ) ?? [];
      assert.ok(
        emails.every((email) => email.toLowerCase() === 'hr@virufy.org'),
        `${lang}: unapproved email in job text`
      );
    }
  }
  for (const id of pending)
    assert.ok(Object.hasOwn(english, id), `Stale translation TODO: ${id}`);
});

test('invalid final region leaves all outputs unchanged', async (t) => {
  const root = await fixture(t);
  const before = await snapshot(root);
  await assert.rejects(
    syncJobs({ ...seeds, JP: seeds.JP + 'bad,row\n' }, root)
  );
  assert.deepEqual(await snapshot(root), before);
});

test('data literals reject executable expressions', () => {
  assert.throws(() => parseLiteral('{ title: process.exit() }'));
  assert.throws(() => parseLiteral('{ title: (() => "unsafe")() }'));
  assert.throws(() => parseLiteral('{}; alert(1)'));
});

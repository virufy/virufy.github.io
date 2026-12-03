import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, cp, readFile, writeFile, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { runInNewContext } from 'node:vm';
import {
  COLUMNS, ROOT, parseCSV, encodeCSV, validateCSV, syncJobs, readData,
} from './sync-jobs.mjs';

const seed = await readFile(resolve(ROOT, 'scripts/jobs/jobs_seed.csv'), 'utf8');
const csv = (rows) => encodeCSV([COLUMNS, ...rows.map((row) => COLUMNS.map((key) => row[key]))]);
async function fixture(t) {
  const root = await mkdtemp(resolve(ROOT, 'scripts/jobs/.test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(resolve(root, 'scripts/jobs'), { recursive: true });
  for (const lang of ['en', 'ja', 'es', 'ar']) {
    await mkdir(resolve(root, `app/i18n/${lang}`), { recursive: true });
    for (const name of ['jobListing', 'jobDetails']) {
      await cp(resolve(ROOT, `app/i18n/${lang}/${name}.ts`), resolve(root, `app/i18n/${lang}/${name}.ts`));
    }
  }
  // Build a seed baseline even after the live Sheet has changed repository data.
  await syncJobs(seed, root);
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
  assert.deepEqual(parseCSV('\uFEFFa,b,c\r\n"hello, world","a""b","line1\r\nline2"\r\nx,y,\r\n'), [
    ['a', 'b', 'c'], ['hello, world', 'a"b', 'line1\r\nline2'], ['x', 'y', ''],
  ]);
  assert.deepEqual(parseCSV('""'), [['']]);
  assert.deepEqual(parseCSV('a,b\n1,2'), [['a', 'b'], ['1', '2']]);
  for (const malformed of ['"unfinished', 'a"b,c', '"a"oops,b']) {
    assert.throws(() => parseCSV(malformed));
  }
});

test('validation rejects schema, IDs, empty titles, status, lengths and scripts', () => {
  const rows = validateCSV(seed);
  for (const patch of [
    { id: 'abc' }, { id: '0' }, { id: '01' }, { id: '1.5' },
    { title: ' ' }, { detail_title: '' }, { category: '' }, { location: '' },
    { status: 'pending' }, { title: 'x'.repeat(301) },
    { summary: 'x'.repeat(20001) }, { summary: '<b>test</b>' },
    { summary: '<script>alert(1)</script>' }, { summary: 'javascript:alert(1)' },
    { summary: 'document.cookie' }, { summary: 'onerror=alert(1)' },
    { responsibilities: 'one |  | three' },
  ]) assert.throws(() => validateCSV(csv([{ ...rows[0], ...patch }])));
  assert.throws(() => validateCSV(csv([rows[0], rows[0]])));
  assert.throws(() => validateCSV('id,title\n1,role\n'));
  assert.throws(() => validateCSV(encodeCSV([COLUMNS])));
  assert.throws(() => validateCSV(encodeCSV([[...COLUMNS, 'title']])));
  assert.throws(() => validateCSV(seed + 'bad,row\n'));
});

test('seed round trip leaves all eight data files byte-identical', async (t) => {
  const root = await fixture(t);
  const before = await snapshot(root);
  assert.equal(await syncJobs(seed, root), 27);
  assert.deepEqual(await snapshot(root), before);
  assert.match(await readFile(resolve(root, 'scripts/jobs/TRANSLATION_TODO.md'), 'utf8'), /No roles/);
});

test('invalid input changes nothing, even after valid rows', async (t) => {
  const root = await fixture(t);
  await syncJobs(seed, root);
  const before = await snapshot(root);
  const todo = await readFile(resolve(root, 'scripts/jobs/TRANSLATION_TODO.md'), 'utf8');
  await assert.rejects(syncJobs(seed + 'bad,row\n', root));
  assert.deepEqual(await snapshot(root), before);
  assert.equal(await readFile(resolve(root, 'scripts/jobs/TRANSLATION_TODO.md'), 'utf8'), todo);
});

test('closed roles disappear; changed/new roles fall back; sync is deterministic', async (t) => {
  const root = await fixture(t);
  const rows = validateCSV(seed);
  const unchanged = rows.find((row) => row.id === '2');
  const oldJa = (await readData(root, 'ja', 'jobDetails')).data[unchanged.id];
  rows.find((row) => row.id === '1').status = 'closed';
  rows.find((row) => row.id === '3').summary = "An updated description with 'quotes' and a newline\nsecond line";
  rows.push({ ...rows[0], id: '99', title: 'New role', detail_title: 'New role' });
  const input = csv(rows);
  await syncJobs(input, root);
  for (const lang of ['en', 'ja', 'es', 'ar']) {
    const details = (await readData(root, lang, 'jobDetails')).data;
    const listing = (await readData(root, lang, 'jobListing')).data;
    assert.equal(details['1'], undefined);
    assert.ok(!listing.jobList.flatMap((g) => g.positions).some((p) => p.id === 1));
    assert.equal(details['3'].description, rows.find((row) => row.id === '3').summary);
    assert.equal(details['99'].title, 'New role');
  }
  assert.deepEqual((await readData(root, 'ja', 'jobDetails')).data['2'], oldJa);
  const before = await snapshot(root);
  const todo = await readFile(resolve(root, 'scripts/jobs/TRANSLATION_TODO.md'), 'utf8');
  assert.match(todo, /- 3:/);
  assert.match(todo, /- 99:/);
  assert.doesNotMatch(todo, /- 2:/);
  await syncJobs(input, root);
  assert.deepEqual(await snapshot(root), before);
  assert.equal(await readFile(resolve(root, 'scripts/jobs/TRANSLATION_TODO.md'), 'utf8'), todo);
  await syncJobs(csv(rows.map((row) => ({ ...row, status: 'closed' }))), root);
  assert.deepEqual((await readData(root, 'en', 'jobDetails')).data, {});
  assert.deepEqual((await readData(root, 'ja', 'jobListing')).data.jobList, []);
});

test('static routes use actual IDs, including gaps and no open roles', async () => {
  const source = await readFile(
    resolve(ROOT, 'app/[lang]/join-us/[id]/page.tsx'),
    'utf8'
  );
  const code = source
    .slice(
      source.indexOf('export function generateStaticParams'),
      source.indexOf('const JobDetailPage')
    )
    .replace('export function', 'function')
    .replace(
      'const staticParams: { lang: Locale; id: string }[] = [];',
      'const staticParams = [];'
    );
  const routes = (details) => JSON.parse(runInNewContext(
    `${code} JSON.stringify(generateStaticParams());`,
    { i18n: { locales: ['en', 'ja'] }, englishJobDetails: details }
  ));
  assert.deepEqual(routes({ 2: {}, 99: {} }), [
    { lang: 'en', id: '2' },
    { lang: 'en', id: '99' },
    { lang: 'ja', id: '2' },
    { lang: 'ja', id: '99' },
  ]);
  assert.deepEqual(routes({}), []);
});

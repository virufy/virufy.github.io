import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';

export const ROOT = fileURLToPath(new URL('../../', import.meta.url));
export const COLUMNS = [
  'id',
  'status',
  'title',
  'detail_title',
  'category',
  'location',
  'commitment',
  'summary',
  'responsibilities',
  'qualifications',
  'desired_skills',
  'questions',
  'hiring_manager',
];
export const REGIONS = ['US', 'UAE', 'JP'];
// Optional per-language columns, e.g. title_ja, summary_es, questions_ar. When a
// cell is filled it is used for that language; blank cells fall back to an existing
// reviewed translation of the same English text, else to English (listed in the TODO).
export const LANGS = ['ja', 'es', 'ar'];
export const TRANSLATABLE = [
  'title',
  'detail_title',
  'category',
  'location',
  'commitment',
  'summary',
  'responsibilities',
  'qualifications',
  'desired_skills',
  'questions',
];
export const LOCALIZED = TRANSLATABLE.flatMap((key) =>
  LANGS.map((lang) => `${key}_${lang}`)
);
const baseKey = (key) => (LOCALIZED.includes(key) ? key.slice(0, -3) : key);
const LISTS = {
  commitment: 'hours',
  responsibilities: 'responsibilities',
  qualifications: 'minQualifications',
  desired_skills: 'desiredSkills',
  questions: 'questions',
};
const MAX_BYTES = 2_000_000;

// RFC 4180, also accepting LF records and a UTF-8 BOM from spreadsheets.
export function parseCSV(input) {
  if (Buffer.byteLength(input) > MAX_BYTES) throw new Error('CSV exceeds 2 MB');
  const text = input.replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let field = '';
  let state = 'start';
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (state === 'quoted') {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else state = 'end';
      } else field += c;
      continue;
    }
    if (c === ',' || c === '\r' || c === '\n') {
      row.push(field);
      field = '';
      state = 'start';
      if (c !== ',') {
        if (c === '\r' && text[i + 1] === '\n') i++;
        rows.push(row);
        row = [];
      }
    } else if (c === '"' && state === 'start') state = 'quoted';
    else {
      if (state === 'end' || c === '"')
        throw new Error('Malformed CSV quoting');
      field += c;
      state = 'plain';
    }
  }
  if (state === 'quoted') throw new Error('Unterminated CSV quote');
  if (row.length || field || state !== 'start') rows.push([...row, field]);
  return rows;
}

export function encodeCSV(rows) {
  return (
    rows
      .map((row) =>
        row
          .map((value) => {
            // Keep original punctuation without literal em dashes in the seed.
            const text = String(value).replaceAll('\u2014', '\\u2014');
            return /[",\r\n]/.test(text)
              ? `"${text.replaceAll('"', '""')}"`
              : text;
          })
          .join(',')
      )
      .join('\r\n') + '\r\n'
  );
}

export function validateCSV(text, region = 'US', known = new Map()) {
  if (!REGIONS.includes(region)) throw new Error('Invalid region');
  const [header, ...records] = parseCSV(text);
  if (
    !header ||
    new Set(header).size !== header.length ||
    COLUMNS.filter(
      (key) => !['id', 'hiring_manager', 'location'].includes(key)
    ).some((key) => !header.includes(key)) ||
    header.some((key) => !COLUMNS.includes(key) && !LOCALIZED.includes(key))
  ) {
    throw new Error(
      `CSV has invalid columns. Supported columns: ${COLUMNS.join(', ')}`
    );
  }
  if (!records.length || records.length > 1000) {
    throw new Error('Expected 1-1000 role rows');
  }
  const ids = new Set();
  return records.map((record, index) => {
    const fail = (message) => {
      throw new Error(`Row ${index + 2}: ${message}`);
    };
    if (record.length !== header.length) fail('incorrect column count');
    const row = Object.fromEntries(
      header.map((key, i) => [key, record[i].replaceAll('\\u2014', '\u2014')])
    );
    for (const [key, value] of Object.entries(row)) {
      const limit = ['title', 'detail_title', 'category', 'location'].includes(
        baseKey(key)
      )
        ? 300
        : 20000;
      if (value.length > limit) fail(`${key} is too long (max ${limit})`);
      if (
        /[<>]|\b(?:javascript|vbscript)\s*:|\bon\w+\s*=|\b(?:eval|alert|Function)\s*\(|\bdocument\s*\.|\bwindow\s*\.|\bdata\s*:\s*text\/html|[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/i.test(
          value
        )
      ) {
        fail(`${key} contains HTML, script content or control characters`);
      }
    }
    // HR may drop the id and location columns from the Sheet: keep the role's
    // existing URL and location by title, else fall back to the region default.
    const prior = known.get(`${region}|${row.title.trim().toLowerCase()}`);
    row.id ||= prior?.id || '';
    row.location ||=
      prior?.location || known.get(`${region}|`)?.location || 'Remote';
    row.id ||= `${region.toLowerCase()}-${row.title
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')}`;
    if (
      !/^(?:[1-9]\d{0,8}|[a-z][a-z0-9]*(?:-[a-z0-9]+)+)$/.test(row.id) ||
      row.id.length > 300 ||
      ids.has(row.id)
    ) {
      fail('id must be a unique numeric ID or lowercase hyphenated slug');
    }
    row.region = region;
    ids.add(row.id);
    if (!['open', 'closed'].includes(row.status))
      fail('status must be open or closed');
    for (const key of ['title', 'detail_title', 'category', 'location']) {
      if (!row[key].trim()) fail(`${key} is required`);
    }
    for (const key of header.filter((key) => baseKey(key) in LISTS)) {
      if (
        row[key] &&
        row[key].split(' | ').some((item) => !item.trim() || item.length > 4000)
      ) {
        fail(`${key} has an empty or oversized list item`);
      }
    }
    return row;
  });
}

// The checked-in TS data modules are parsed as plain object literals. Nothing is evaluated.
export function parseLiteral(text) {
  let i = 0;
  const fail = (what) => {
    throw new Error(`Unsupported data literal (${what}) at offset ${i}`);
  };
  const skip = () => {
    for (;;) {
      while (i < text.length && /\s/.test(text[i])) i++;
      if (text.startsWith('//', i))
        i = text.indexOf('\n', i) < 0 ? text.length : text.indexOf('\n', i);
      else if (text.startsWith('/*', i))
        i = text.indexOf('*/', i) < 0 ? text.length : text.indexOf('*/', i) + 2;
      else return;
    }
  };
  const ESCAPES = {
    n: '\n',
    r: '\r',
    t: '\t',
    b: '\b',
    f: '\f',
    v: '\v',
    0: '\0',
  };
  const string = () => {
    const quote = text[i++];
    let out = '';
    while (i < text.length && text[i] !== quote) {
      if (text[i] === '\n') fail('line break in string');
      if (text[i] !== '\\') {
        out += text[i++];
        continue;
      }
      const c = text[++i];
      if (c === 'u') {
        const hex = text.slice(i + 1, i + 5);
        if (!/^[0-9a-fA-F]{4}$/.test(hex)) fail('unicode escape');
        out += String.fromCharCode(Number.parseInt(hex, 16));
        i += 5;
      } else {
        out += c in ESCAPES ? ESCAPES[c] : c;
        i++;
      }
    }
    if (text[i] !== quote) fail('unterminated string');
    i++;
    return out;
  };
  const value = () => {
    skip();
    const c = text[i];
    if (c === "'" || c === '"') return string();
    if (c === '[') {
      i++;
      const list = [];
      for (;;) {
        skip();
        if (text[i] === ']') break;
        list.push(value());
        skip();
        if (text[i] === ',') i++;
        else if (text[i] !== ']') fail('array');
      }
      i++;
      return list;
    }
    if (c === '{') {
      i++;
      const object = {};
      for (;;) {
        skip();
        if (text[i] === '}') break;
        let key;
        if (text[i] === "'" || text[i] === '"') key = string();
        else {
          const m = /^[A-Za-z_$][\w$]*|^\d+/.exec(text.slice(i, i + 80));
          if (!m) fail('object key');
          key = m[0];
          i += key.length;
        }
        skip();
        if (text[i++] !== ':') fail('missing colon');
        object[key] = value();
        skip();
        if (text[i] === ',') i++;
        else if (text[i] !== '}') fail('object');
      }
      i++;
      return object;
    }
    const m = /^(-?\d+(?:\.\d+)?|true|false|null)\b/.exec(
      text.slice(i, i + 40)
    );
    if (!m) fail('value');
    i += m[0].length;
    return JSON.parse(m[0]);
  };
  const result = value();
  skip();
  if (i !== text.length) fail('trailing content');
  return result;
}

export async function readData(root, lang, name) {
  const path = resolve(root, `app/i18n/${lang}/${name}.ts`);
  const source = await readFile(path, 'utf8');
  const start = source.indexOf(' = {') + 3;
  const end = source.lastIndexOf(`;\n\nexport default ${name}`);
  if (start < 3 || end < start)
    throw new Error(`Unexpected module layout: ${path}`);
  return { path, source, data: parseLiteral(source.slice(start, end)) };
}

export function seedRows(listing, details) {
  return listing.jobList.flatMap(({ category, positions }) =>
    positions.map((position) => {
      const detail = details[position.id];
      const row = {
        id: String(position.id),
        region: position.region || 'US',
        hiring_manager: '',
        status: 'open',
        title: position.title,
        detail_title: detail.title,
        category,
        location: position.remote,
        summary: detail.description,
      };
      for (const [column, key] of Object.entries(LISTS)) {
        if (detail[key].some((item) => item.includes(' | ')))
          throw new Error('List contains reserved separator');
        row[column] = detail[key].join(' | ');
      }
      return row;
    })
  );
}

// Stable single-quoted TypeScript literals, without a formatter dependency.
function literal(value, depth = 0) {
  const pad = '  '.repeat(depth);
  const next = `${pad}  `;
  if (typeof value === 'string') {
    const escaped = value
      .replaceAll('\\', '\\\\')
      .replaceAll("'", "\\'")
      .replaceAll('\r', '\\r')
      .replaceAll('\n', '\\n')
      .replaceAll('\u2014', '\\u2014')
      .replaceAll('\u2028', '\\u2028')
      .replaceAll('\u2029', '\\u2029');
    return `'${escaped}'`;
  }
  if (typeof value === 'number') return String(value);
  if (Array.isArray(value)) {
    if (!value.length) return '[]';
    const items = value.map((item) => literal(item, depth + 1));
    const inline = `[${items.join(', ')}]`;
    if (!inline.includes('\n') && next.length + inline.length < 80)
      return inline;
    return `[\n${items.map((item) => `${next}${item},`).join('\n')}\n${pad}]`;
  }
  const properties = Object.entries(value).map(([key, item]) => {
    const label = /^[a-zA-Z]\w*$/.test(key) ? key : literal(key);
    const content = literal(item, depth + 1);
    const prefix = `${next}${label}:`;
    const separator =
      typeof item === 'string' && prefix.length + content.length + 2 > 80
        ? `\n${next}  `
        : ' ';
    return `${prefix}${separator}${content},`;
  });
  return `{\n${properties.join('\n')}\n${pad}}`;
}

function render(module, name, data) {
  if (isDeepStrictEqual(module.data, data)) return module.source;
  const start = module.source.indexOf(' = {') + 3;
  const end = module.source.lastIndexOf(`;\n\nexport default ${name}`);
  if (start < 3 || end < start)
    throw new Error(`Unexpected module layout: ${module.path}`);
  return (
    module.source.slice(0, start) + literal(data) + module.source.slice(end)
  );
}

// First date each open role was published, for the JobPosting datePosted field. Kept while the
// role stays open, dropped when it closes, so a reopened role counts as a new posting.
export const POSTING_DATES = 'app/i18n/jobPostingDates.json';

export function postingDates(rows, previous, today) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(today)) throw new Error('Invalid sync date');
  return Object.fromEntries(
    rows.map((row) => [
      row.id,
      /^\d{4}-\d{2}-\d{2}$/.test(previous?.[row.id] ?? '')
        ? previous[row.id]
        : today,
    ])
  );
}

export async function syncJobs(
  inputs,
  root = ROOT,
  { today = new Date().toISOString().slice(0, 10) } = {}
) {
  if (!inputs || REGIONS.some((region) => typeof inputs[region] !== 'string')) {
    throw new Error('All three regional CSVs are required');
  }
  const known = new Map();
  for (const row of seedRows(
    (await readData(root, 'en', 'jobListing')).data,
    (await readData(root, 'en', 'jobDetails')).data
  )) {
    const entry = { id: String(row.id), location: row.location };
    known.set(`${row.region}|${row.title.trim().toLowerCase()}`, entry);
    if (!known.has(`${row.region}|`)) known.set(`${row.region}|`, entry);
  }
  const allRows = REGIONS.flatMap((region) =>
    validateCSV(inputs[region], region, known)
  );
  if (new Set(allRows.map((row) => row.id)).size !== allRows.length) {
    throw new Error('IDs must be unique across all regions');
  }
  const rows = allRows.filter((row) => row.status === 'open');
  const enListing = await readData(root, 'en', 'jobListing');
  const enDetails = await readData(root, 'en', 'jobDetails');
  const oldRows = new Map(
    seedRows(enListing.data, enDetails.data).map((row) => [row.id, row])
  );
  const todoPath = resolve(root, 'scripts/jobs/TRANSLATION_TODO.md');
  let previousTodo = '';
  try {
    previousTodo = await readFile(todoPath, 'utf8');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  const pending = new Set(
    [...previousTodo.matchAll(/^- ([a-z0-9-]+):/gm)].map((match) => match[1])
  );
  const changes = [];
  const todos = new Set();
  for (const lang of ['en', 'ja', 'es', 'ar']) {
    const listing =
      lang === 'en' ? enListing : await readData(root, lang, 'jobListing');
    const details =
      lang === 'en' ? enDetails : await readData(root, lang, 'jobDetails');
    const positions = new Map(
      listing.data.jobList.flatMap((group) =>
        group.positions.map((position) => [
          String(position.id),
          { ...position, category: group.category },
        ])
      )
    );
    const groups = new Map();
    const result = {};
    for (const row of rows) {
      let missing = false;
      const translate = (column, getValue) => {
        if (lang === 'en') return getValue(row.id, row);
        // A filled per-language column in the Sheet wins.
        const own = row[`${column}_${lang}`]?.trim();
        if (own) return column in LISTS ? own.split(' | ') : own;
        const candidates = [...oldRows.values()].filter(
          (old) => old[column] === row[column]
        );
        // Prefer reviewed translations over a pending English fallback.
        candidates.sort(
          (a, b) => Number(pending.has(a.id)) - Number(pending.has(b.id))
        );
        for (const old of candidates) {
          if (
            !pending.has(old.id) &&
            positions.has(old.id) &&
            details.data[old.id]
          ) {
            return getValue(old.id, old);
          }
        }
        missing = true;
        return column in LISTS
          ? row[column]
            ? row[column].split(' | ')
            : []
          : row[column];
      };
      const category = translate('category', (id, source) =>
        lang === 'en' ? source.category : positions.get(id).category
      );
      if (!groups.has(category)) groups.set(category, []);
      groups.get(category).push({
        title: translate('title', (id, source) =>
          lang === 'en' ? source.title : positions.get(id).title
        ),
        remote: translate('location', (id, source) =>
          lang === 'en' ? source.location : positions.get(id).remote
        ),
        id: /^\d+$/.test(row.id) ? Number(row.id) : row.id,
        region: row.region,
      });
      const detail = {
        title: translate('detail_title', (id, source) =>
          lang === 'en' ? source.detail_title : details.data[id].title
        ),
        description: translate('summary', (id, source) =>
          lang === 'en' ? source.summary : details.data[id].description
        ),
        region: row.region,
      };
      for (const [column, key] of Object.entries(LISTS)) {
        detail[key] = translate(column, (id, source) =>
          lang === 'en'
            ? source[column]
              ? source[column].split(' | ')
              : []
            : details.data[id][key]
        );
      }
      if (missing) todos.add(row.id);
      result[row.id] = detail;
    }
    const nextListing = {
      ...listing.data,
      jobList: [...groups].map(([category, positions]) => ({
        category,
        positions,
      })),
    };
    changes.push([listing.path, render(listing, 'jobListing', nextListing)]);
    changes.push([details.path, render(details, 'jobDetails', result)]);
  }
  const todo =
    '# Translation TODO\n\n' +
    (todos.size
      ? 'English fallback roles needing review in ja, es and ar:\n\n' +
        rows
          .filter((row) => todos.has(row.id))
          .map(
            (row) => `- ${row.id}: ${row.title.replaceAll('\u2014', '\\u2014')}`
          )
          .join('\n') +
        '\n'
      : 'No roles need translation.\n');
  changes.push([todoPath, todo]);
  const datesPath = resolve(root, POSTING_DATES);
  let previousDates = {};
  try {
    previousDates = JSON.parse(await readFile(datesPath, 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  changes.push([
    datesPath,
    JSON.stringify(postingDates(rows, previousDates, today), null, 2) + '\n',
  ]);
  // All parsing, validation and rendering finish before any file is changed.
  for (const [path, content] of changes) {
    let current;
    try {
      current = await readFile(path, 'utf8');
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
    if (current !== content) await writeFile(path, content);
  }
  return rows.length;
}

async function main() {
  const paths = process.argv.slice(2);
  if (paths.length && ![1, 3].includes(paths.length))
    throw new Error('Pass a directory or three CSV paths');
  const inputs = {};
  // Check every URL before starting downloads. Never print URL values.
  if (!paths.length) {
    for (const region of REGIONS) {
      const value = process.env[`JOBS_CSV_URL_${region}`];
      if (!value) throw new Error(`Missing JOBS_CSV_URL_${region}`);
      if (new URL(value).protocol !== 'https:')
        throw new Error('CSV URLs must use HTTPS');
    }
  }
  for (const [index, region] of REGIONS.entries()) {
    if (paths.length) {
      const path =
        paths.length === 1
          ? resolve(paths[0], `${region.toLowerCase()}.csv`)
          : resolve(paths[index]);
      if (!path.toLowerCase().endsWith('.csv'))
        throw new Error('Local inputs must be .csv files');
      inputs[region] = await readFile(path, 'utf8');
    } else {
      const response = await fetch(process.env[`JOBS_CSV_URL_${region}`], {
        signal: AbortSignal.timeout(30000),
        redirect: 'follow',
      });
      // Google Sheets CSV exports redirect to another Google host. Only HTTPS is accepted.
      if (new URL(response.url).protocol !== 'https:')
        throw new Error('CSV download was redirected away from HTTPS');
      if (!response.ok)
        throw new Error(`CSV download failed: HTTP ${response.status}`);
      const chunks = [];
      let size = 0;
      for await (const chunk of response.body) {
        size += chunk.length;
        if (size > MAX_BYTES) throw new Error('CSV exceeds 2 MB');
        chunks.push(chunk);
      }
      inputs[region] = Buffer.concat(chunks).toString('utf8');
    }
  }
  console.log(`Synced ${await syncJobs(inputs)} open roles.`);
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  main().catch(() => {
    // Avoid echoing a published URL, response body or other environment values.
    console.error(
      'Jobs sync failed. Check CSV schema, content, path and URL availability. No invalid CSV was applied.'
    );
    process.exitCode = 1;
  });
}

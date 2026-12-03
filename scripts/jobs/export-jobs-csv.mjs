import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { COLUMNS, ROOT, encodeCSV, readData, seedRows } from './sync-jobs.mjs';

const listing = await readData(ROOT, 'en', 'jobListing');
const details = await readData(ROOT, 'en', 'jobDetails');
const rows = seedRows(listing.data, details.data);
await writeFile(
  resolve(ROOT, 'scripts/jobs/jobs_seed.csv'),
  encodeCSV([COLUMNS, ...rows.map((row) => COLUMNS.map((key) => row[key]))])
);
console.log(`Exported ${rows.length} roles to scripts/jobs/jobs_seed.csv`);

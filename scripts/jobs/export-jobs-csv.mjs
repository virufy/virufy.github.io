import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import {
  COLUMNS,
  REGIONS,
  ROOT,
  encodeCSV,
  readData,
  seedRows,
} from './sync-jobs.mjs';

const listing = await readData(ROOT, 'en', 'jobListing');
const details = await readData(ROOT, 'en', 'jobDetails');
const rows = seedRows(listing.data, details.data);
const directory = resolve(ROOT, 'scripts/jobs/seed');
await mkdir(directory, { recursive: true });
for (const region of REGIONS) {
  const regional = rows.filter((row) => row.region === region);
  await writeFile(
    resolve(directory, `${region.toLowerCase()}.csv`),
    encodeCSV([
      COLUMNS,
      ...regional.map((row) => COLUMNS.map((key) => row[key])),
    ])
  );
  console.log(`Exported ${regional.length} ${region} roles.`);
}

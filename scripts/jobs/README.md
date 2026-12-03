# Volunteer roles from Google Sheets

## HR setup and editing

Import `jobs_seed.csv` into one Google Sheet tab. Keep the header names and stable
positive numeric IDs. Add a new unique ID for each new role; never recycle IDs.
Set `status` to `open` or `closed`. Closed or deleted rows disappear from all four
languages, including their detail routes. CSV row order controls category and role
order. Keep categories together.

Columns: `id`, `status`, `title` (listing), `detail_title` (detail page), `category`,
`location`, `commitment`, `summary`, `responsibilities`, `qualifications`,
`desired_skills`, `questions`.

Separate list items in commitment, responsibilities, qualifications, desired skills
and questions with ` | `. Empty lists are allowed. Do not put that separator inside
an item. Commas and line breaks within cells are supported. Plain text only; HTML
and script content are rejected. Titles, categories and locations are required
(max 300 characters); other cells allow 20,000 characters, list items 4,000.
At most 1,000 roles and 2 MB per CSV are accepted. A header-only sheet is rejected;
to close every role, retain the rows and mark them all closed.

Some existing listing and detail titles differ; both columns preserve them. Existing
em dash punctuation is represented as the literal escape `\u2014` in CSV and decoded
on import to preserve the rendered text. Existing source comments and shared page
labels are outside the role model. The Unix Administrator placeholder remains.

## Publish and configure

In Sheets, use File > Share > Publish to web. Select only the jobs tab and choose
Comma-separated values (.csv), then publish. This makes that tab public: include
only public role descriptions. Copy the published CSV URL.

In the repository, Settings > Secrets and variables > Actions > Variables, add
`JOBS_CSV_URL` with that URL. Enable Actions and the repository setting allowing
GitHub Actions to create pull requests. No personal access token is needed.

## Local checks

Use Node 20 or newer, without installing dependencies:

```sh
node scripts/jobs/export-jobs-csv.mjs
node scripts/jobs/sync-jobs.mjs scripts/jobs/jobs_seed.csv
node --test scripts/jobs/sync-jobs.test.mjs
```

The exporter overwrites the seed using current English data; normally leave the
seed as the initial import. To fetch the configured Sheet locally, set
`JOBS_CSV_URL` in your environment and run `node scripts/jobs/sync-jobs.mjs`.
Invalid input fails before writing files.

## Review and translations

The workflow runs weekly or through Actions > Sync volunteer jobs > Run workflow.
An unset variable produces a notice and exits successfully. Changes open a PR
into `Testing` on `jobs-sync/DATE` (a unique suffix is added for same-day reruns).
Review and merge through the normal process; the workflow never pushes to Testing
or main. Scheduled workflows run from the default branch, so this workflow must
also reach that branch for the weekly trigger to activate.

Unchanged roles retain existing ja, es and ar text. New or changed English roles
use English for the whole role and appear in `TRANSLATION_TODO.md`; pending entries
survive repeated syncs. Translators update the locale files in a reviewed PR, then
remove the corresponding TODO entries once all three languages are complete.

# Regional volunteer roles

## HR editing

Use three tabs: US and Global, UAE, and Japan. Import `seed/us.csv`,
`seed/uae.csv`, and `seed/jp.csv` into the matching tabs. Each feed has these
columns:

`id`, `status`, `title`, `detail_title`, `category`, `location`, `commitment`,
`summary`, `responsibilities`, `qualifications`, `desired_skills`, `questions`,
`hiring_manager`.

Optional translation columns can follow at the far right, named
`<column>_<lang>` for `ja`, `es` and `ar`, for example `title_ja`,
`summary_es` or `responsibilities_ar`. Any of `title`, `detail_title`,
`category`, `location`, `commitment`, `summary`, `responsibilities`,
`qualifications`, `desired_skills` and `questions` can have one. A filled cell
is used on that language's pages, with the same ` | ` list separator. A blank
cell reuses an existing reviewed translation of the same English text, else
shows English and lists the role in `TRANSLATION_TODO.md`. A role leaves the
TODO once every field has a translation in every language.

`id` and `hiring_manager` are optional columns. Keep existing US numeric IDs to
preserve their URLs. A blank ID generates a lowercase region-prefixed title slug,
for example `uae-executive-intern`. IDs must be unique across all tabs, including
closed roles. A title change changes a generated URL; enter the previous ID to
keep that URL. Never recycle IDs. `hiring_manager` is internal and is never written
to site data or the translation TODO. Keep it blank in publicly published feeds.

To add a role, add a row in each region where it is available and set `status` to
`open`. To close a role, mark it `closed` or delete its row in the relevant tab.
Closed roles lose their listing and detail route. To close an entire region, keep
at least one row marked closed. Header-only feeds are rejected.

Use ` | ` between list items in commitment, responsibilities, qualifications,
desired skills, and questions. Empty lists are allowed. Do not use that separator
inside an item. CSV quoting supports commas and line breaks. Content must be plain
text. Titles, categories, and locations are required, up to 300 characters.
Other fields allow 20,000 characters, list items 4,000. Each CSV allows up to
1,000 rows and 2 MB. Existing punctuation can use the literal escape `\u2014`.
The Unix Administrator placeholder is preserved.

## Google for Jobs

Each role page carries schema.org `JobPosting` JSON-LD built by
`scripts/jobs/job-posting.mjs` from the same synced data the page shows.
`datePosted` comes from `app/i18n/jobPostingDates.json`, which the sync keeps:
a role keeps its first-published date while open, a new role gets the sync
date, and a closed role drops out (its page and markup go with it). There is
no salary or closing date in the Sheet, so neither is emitted. Placeholder
("Coming soon") roles, general applications and untranslated English
fallbacks outside `/en` carry no markup.

## Repository configuration

Publish a separate CSV feed for each region using Sheets' Publish to web option.
Published feeds are public. Include only public job information and leave the
internal hiring manager column blank, or publish a separate sanitized tab.
Configure these repository Actions variables with HTTPS CSV URLs:

- `JOBS_CSV_URL_US`
- `JOBS_CSV_URL_UAE`
- `JOBS_CSV_URL_JP`

The weekly or manually triggered workflow skips if all three are unset. Partial
configuration fails without applying data. Changes go to a new review branch and
a PR targeting `Testing`; the workflow never pushes directly to `Testing` or
`main`. Enable Actions' permission to create PRs. No personal token is needed.
Scheduled workflows must be present on the default branch.

## Local checks

Use Node 20 or newer. No dependency installation is needed.

```sh
node scripts/jobs/sync-jobs.mjs scripts/jobs/seed
node scripts/jobs/sync-jobs.mjs scripts/jobs/seed/us.csv scripts/jobs/seed/uae.csv scripts/jobs/seed/jp.csv
node --test scripts/jobs/
node scripts/jobs/export-jobs-csv.mjs
```

Without arguments, sync downloads all three configured URLs. All feeds are
validated and all outputs rendered before files are written. The exporter writes
the three seed files from current English data, retaining IDs and leaving hiring
managers blank. Seed row order controls category and role order.

## Translation review

Matching English field values reuse reviewed Japanese, Spanish, and Arabic text
across regions and IDs. Unmatched fields fall back to English and the role appears
in `TRANSLATION_TODO.md`. Pending roles remain pending on repeated syncs.
Translate the locale files and remove the role's TODO entry after all three
languages are reviewed. The two new Management roles already have translations.

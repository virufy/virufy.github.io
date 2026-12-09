import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { ROOT, POSTING_DATES, readData } from './sync-jobs.mjs';
import { jobPosting, locationFields, isPostable } from './job-posting.mjs';

const LANGS = ['en', 'ja', 'es', 'ar'];
// Google's JobPosting rules (developers.google.com/search/docs/appearance/structured-data/job-posting).
const EMPLOYMENT = ['FULL_TIME', 'PART_TIME', 'CONTRACTOR', 'TEMPORARY', 'INTERN', 'VOLUNTEER', 'PER_DIEM', 'OTHER'];

function checkGoogleRules(posting, label) {
  assert.equal(posting['@context'], 'https://schema.org/');
  assert.equal(posting['@type'], 'JobPosting');
  for (const key of ['title', 'description', 'datePosted', 'hiringOrganization']) {
    assert.ok(posting[key], `${label}: ${key} required`);
  }
  assert.match(posting.datePosted, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(!Number.isNaN(Date.parse(posting.datePosted)));
  assert.notEqual(posting.description, posting.title, `${label}: description equals title`);
  assert.match(posting.description, /^<p>/, `${label}: description needs paragraph breaks`);
  assert.doesNotMatch(posting.description, /<(?!\/?(?:p|ul|li)>)/, `${label}: only p, ul and li tags`);
  assert.ok(EMPLOYMENT.includes(posting.employmentType));
  assert.equal(posting.hiringOrganization.name, 'Virufy');
  // A remote job needs a country: applicantLocationRequirements, or a jobLocation country.
  if (posting.jobLocationType) {
    assert.equal(posting.jobLocationType, 'TELECOMMUTE');
    const countries = [posting.applicantLocationRequirements].flat();
    assert.ok(countries.length && countries.every((c) => c?.['@type'] === 'Country' && c.name), `${label}: remote job without a country`);
  } else {
    assert.match(posting.jobLocation.address.addressCountry, /^[A-Z]{2}$/, `${label}: jobLocation country`);
  }
  assert.ok(posting.jobLocation || posting.applicantLocationRequirements, `${label}: jobLocation`);
  for (const absent of ['baseSalary', 'validThrough']) assert.equal(posting[absent], undefined);
}

test('location parsing follows the Sheet text and region', () => {
  assert.deepEqual(locationFields('Remote', 'US'), {
    jobLocationType: 'TELECOMMUTE',
    applicantLocationRequirements: ['United States', 'United Kingdom', 'Canada', 'Singapore', 'Indonesia'].map(
      (name) => ({ '@type': 'Country', name })
    ),
  });
  assert.deepEqual(locationFields('Remote or Dubai, UAE', 'UAE').jobLocation.address, {
    '@type': 'PostalAddress',
    addressLocality: 'Dubai',
    addressCountry: 'AE',
  });
  const jp = locationFields('Remote or Japan', 'JP');
  assert.equal(jp.jobLocation, undefined);
  assert.equal(jp.applicantLocationRequirements.name, 'Japan');
  const onsite = locationFields('Tokyo, Japan', 'JP');
  assert.equal(onsite.jobLocationType, undefined);
  assert.deepEqual(onsite.jobLocation.address.addressLocality, 'Tokyo');
  assert.equal(locationFields('Remote', 'XX'), null);
});

test('no posting without a date, a description or a translation', () => {
  const detail = { title: 'Role', description: 'About the role', region: 'US', responsibilities: ['A <b> & c'] };
  const base = { id: '1', lang: 'en', detail, englishDetail: detail, englishLocation: 'Remote', datePosted: '2026-12-09' };
  const posting = jobPosting(base);
  checkGoogleRules(posting, 'fixture');
  assert.match(posting.description, /<li>A &lt;b&gt; &amp; c<\/li>/);
  assert.equal(jobPosting({ ...base, datePosted: undefined }), null);
  assert.equal(jobPosting({ ...base, detail: { ...detail, description: '' } }), null);
  assert.equal(jobPosting({ ...base, lang: 'ja' }), null);
  assert.ok(jobPosting({ ...base, lang: 'ja', detail: { ...detail, description: '役割について' } }));
  // Google content policies: no placeholder roles, no general resume collection.
  const placeholder = { ...detail, description: 'Coming soon' };
  assert.equal(jobPosting({ ...base, detail: placeholder, englishDetail: placeholder }), null);
  const general = { ...detail, title: 'General Volunteer Application' };
  assert.equal(jobPosting({ ...base, detail: general, englishDetail: general }), null);
});

test('every published role page builds a valid JobPosting in each translated language', async () => {
  const dates = JSON.parse(await readFile(resolve(ROOT, POSTING_DATES), 'utf8'));
  const english = (await readData(ROOT, 'en', 'jobDetails')).data;
  const englishListing = (await readData(ROOT, 'en', 'jobListing')).data;
  const englishRemote = new Map(
    englishListing.jobList.flatMap((g) => g.positions).map((p) => [String(p.id), p.remote])
  );
  let count = 0;
  for (const lang of LANGS) {
    const details = (await readData(ROOT, lang, 'jobDetails')).data;
    const listing = (await readData(ROOT, lang, 'jobListing')).data;
    const positions = new Map(listing.jobList.flatMap((g) => g.positions).map((p) => [String(p.id), p]));
    for (const [id, detail] of Object.entries(details)) {
      const posting = jobPosting({
        id,
        lang,
        detail,
        englishDetail: english[id],
        location: positions.get(id).remote,
        englishLocation: englishRemote.get(id),
        regionLabel: listing.regions[detail.region],
        sectionTitles: listing.jobDetailSectionTitles,
        datePosted: dates[id],
      });
      if (lang === 'en' && isPostable(detail)) assert.ok(posting, `en/${id}: no posting`);
      if (!isPostable(english[id])) assert.equal(posting, null, `${lang}/${id}: excluded role`);
      if (!posting) continue;
      checkGoogleRules(posting, `${lang}/${id}`);
      assert.ok(posting.description.includes(positions.get(id).remote), `${lang}/${id}: remote not stated`);
      count++;
    }
  }
  assert.ok(count >= Object.values(english).filter(isPostable).length);
});

test('logo meets the JobPosting width/height ratio', async () => {
  const png = await readFile(resolve(ROOT, 'app/icon.png'));
  const ratio = png.readUInt32BE(16) / png.readUInt32BE(20);
  assert.ok(ratio >= 0.75 && ratio <= 2.5, `ratio ${ratio}`);
});

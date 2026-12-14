// schema.org JobPosting (Google for Jobs) for one role detail page.
// Shared by app/[lang]/join-us/[id]/page.tsx and the jobs tests. Plain JS, no dependencies.
// Rules: https://developers.google.com/search/docs/appearance/structured-data/job-posting
// Only facts the Open Roles Sheet and the page already show are used: no salary, no
// validThrough (the Sheet has no closing date) and no invented address.

export const ORGANIZATION = {
  '@type': 'Organization',
  name: 'Virufy',
  sameAs: 'https://virufy.org',
  // 415x366 PNG: Google needs a width/height ratio between 0.75 and 2.5.
  logo: 'https://virufy.org/icon.png',
};

// Region tab of the Sheet -> countries applicants may work from. The first is the worksite
// country. "US and Global" roles follow Virufy's volunteer country list.
export const REGION_COUNTRIES = {
  US: [
    { code: 'US', name: 'United States' },
    { code: 'GB', name: 'United Kingdom' },
    { code: 'CA', name: 'Canada' },
    { code: 'SG', name: 'Singapore' },
    { code: 'ID', name: 'Indonesia' },
  ],
  UAE: [{ code: 'AE', name: 'United Arab Emirates' }],
  JP: [{ code: 'JP', name: 'Japan' }],
};

const SECTIONS = [
  'responsibilities',
  'minQualifications',
  'desiredSkills',
  'hours',
  'questions',
];

const escape = (text) =>
  String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

// English location from the Sheet, e.g. 'Remote', 'Remote or Dubai, UAE', 'Remote or Japan'.
export function locationFields(englishLocation, region) {
  const countries = REGION_COUNTRIES[region];
  if (!countries) return null;
  const country = countries[0];
  const text = String(englishLocation ?? '').trim();
  const remote = /^remote\b/i.test(text);
  const rest = text.replace(/^remote\b(?:\s+or\b)?/i, '').trim();
  const comma = rest.lastIndexOf(',');
  const locality = comma > 0 ? rest.slice(0, comma).trim() : '';
  const fields = {};
  if (remote) {
    fields.jobLocationType = 'TELECOMMUTE';
    const list = countries.map(({ name }) => ({ '@type': 'Country', name }));
    fields.applicantLocationRequirements = list.length === 1 ? list[0] : list;
  }
  if (locality || !remote) {
    fields.jobLocation = {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        ...(locality ? { addressLocality: locality } : {}),
        addressCountry: country.code,
      },
    };
  }
  return fields;
}

// HTML description in the page's own order: location line, summary, then each list section.
export function descriptionHtml(detail, locationLine, sectionTitles) {
  const parts = [];
  if (locationLine) parts.push(`<p>${escape(locationLine)}</p>`);
  if (detail.description) parts.push(`<p>${escape(detail.description)}</p>`);
  for (const key of SECTIONS) {
    const items = detail[key] ?? [];
    if (!items.length) continue;
    parts.push(
      `<p>${escape(sectionTitles?.[key] ?? key)}</p><ul>${items
        .map((item) => `<li>${escape(item)}</li>`)
        .join('')}</ul>`
    );
  }
  return parts.join('\n');
}

// Google's content policies exclude placeholder roles ("incomplete job descriptions") and
// general applications ("resume collections for open positions only"), so those pages carry none.
export function isPostable(englishDetail) {
  if (/^\s*coming soon\.?\s*$/i.test(englishDetail.description ?? '')) return false;
  if (/\bgeneral\b.*\bapplication\b/i.test(englishDetail.title ?? '')) return false;
  return true;
}

/**
 * JobPosting object for one role in one language, or null when the page must carry none:
 * no first-posted date yet, an untranslated English fallback outside /en (one posting per
 * language, never four copies of the English text), or an unknown region.
 */
export function jobPosting({
  id,
  lang,
  detail,
  englishDetail,
  location,
  englishLocation,
  regionLabel,
  sectionTitles,
  datePosted,
}) {
  if (!detail || !detail.title || !detail.description) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(datePosted ?? '')) return null;
  if (!isPostable(englishDetail ?? detail)) return null;
  if (
    lang !== 'en' &&
    englishDetail &&
    detail.description === englishDetail.description
  ) {
    return null;
  }
  const place = locationFields(englishLocation, detail.region);
  if (!place) return null;
  const locationLine = [location, regionLabel].filter(Boolean).join(' · ');
  return {
    '@context': 'https://schema.org/',
    '@type': 'JobPosting',
    title: detail.title,
    description: descriptionHtml(detail, locationLine, sectionTitles),
    identifier: { '@type': 'PropertyValue', name: 'Virufy', value: String(id) },
    datePosted,
    employmentType: 'VOLUNTEER',
    hiringOrganization: ORGANIZATION,
    ...place,
    // Apply opens a separate Google Form, so this is not a direct apply flow.
    directApply: false,
  };
}

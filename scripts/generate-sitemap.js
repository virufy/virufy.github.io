import fs from 'fs';
import path from 'path';

const locales = ['en', 'ja', 'es', 'ar'];
const outDir = path.resolve(process.cwd(), 'out');
const baseUrl = 'https://virufy.org/';
const excluded = new Set([
  'demo',
  'study',
  'elderlycare',
  'dubai-app',
  'dubai-map',
  'madinah-app',
  'map-madinah',
  'clinic',
  'documents',
  'diagrams',
  '_next',
  '404',
]);
const pages = [];
const translations = new Map();

function addPage(file, locale, segments) {
  const html = fs.readFileSync(file, 'utf8');
  if (
    /<meta\b[^>]*\bname=["']robots["'][^>]*\bcontent=["']noindex/i.test(html) ||
    /http-equiv=["']refresh["']/i.test(html)
  ) {
    return;
  }

  const pagePath = segments.map(encodeURIComponent).join('/');
  const url = locale
    ? `${baseUrl}${locale}/${pagePath ? `${pagePath}/` : ''}`
    : baseUrl;
  // Skip duplicates whose canonical points at another URL (e.g. blog posts in
  // ja/es/ar, which canonicalize to the English original).
  const canonical = html.match(
    /<link\b[^>]*\brel=["']canonical["'][^>]*\bhref=["']([^"']+)["']/i
  );
  if (canonical && canonical[1] !== url) {
    return;
  }
  pages.push({ url, pagePath });
  if (locale) {
    if (!translations.has(pagePath)) translations.set(pagePath, new Map());
    translations.get(pagePath).set(locale, url);
  }
}

function walk(dir, locale, segments = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory() && !excluded.has(entry.name)) {
      walk(file, locale, [...segments, entry.name]);
    } else if (entry.isFile() && entry.name === 'index.html') {
      addPage(file, locale, segments);
    }
  }
}

if (fs.existsSync(path.join(outDir, 'index.html'))) {
  addPage(path.join(outDir, 'index.html'), null, []);
}
for (const locale of locales) {
  const dir = path.join(outDir, locale);
  if (fs.existsSync(dir)) walk(dir, locale);
}

function escapeXml(value) {
  return value.replace(/[&<>"']/g, (character) => {
    return {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&apos;',
    }[character];
  });
}

const entries = pages
  .sort((a, b) => a.url.localeCompare(b.url))
  .map(({ url, pagePath }) => {
    const available = translations.get(pagePath) ?? new Map();
    const alternates = locales
      .filter((locale) => available.has(locale))
      .map((locale) => [locale, available.get(locale)]);
    // Never point an alternate at an absent or excluded English page.
    if (available.has('en'))
      alternates.push(['x-default', available.get('en')]);
    const links = alternates.map(
      ([locale, href]) =>
        `    <xhtml:link rel="alternate" hreflang="${locale}" href="${escapeXml(href)}"/>`
    );
    return [
      '  <url>',
      `    <loc>${escapeXml(url)}</loc>`,
      ...links,
      '  </url>',
    ].join('\n');
  });

fs.writeFileSync(
  path.join(outDir, 'sitemap.xml'),
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n'),
  'utf8'
);
console.log(`Generated sitemap.xml with ${pages.length} URL(s).`);

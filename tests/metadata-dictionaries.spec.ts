import { test, expect } from '@playwright/test';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import en from '../app/i18n/en/metadata';
import ja from '../app/i18n/ja/metadata';
import es from '../app/i18n/es/metadata';
import ar from '../app/i18n/ar/metadata';
import enJobs from '../app/i18n/en/jobDetails';
import jaJobs from '../app/i18n/ja/jobDetails';
import esJobs from '../app/i18n/es/jobDetails';
import arJobs from '../app/i18n/ar/jobDetails';
import blogPosts from '../app/i18n/en/blogPosts';

const dictionaries = { en, ja, es, ar };
const roles = { en: enJobs, ja: jaJobs, es: esJobs, ar: arJobs };

for (const lang of ['en', 'ja', 'es', 'ar'] as const) {
  test(`${lang}: dictionary coverage and unique page and role metadata`, () => {
    const dictionary = dictionaries[lang];
    expect(Object.keys(dictionary).sort()).toEqual(Object.keys(en).sort());
    const entries = Object.values(dictionary);
    expect(new Set(entries.map((entry) => entry.title)).size).toBe(
      entries.length
    );
    expect(new Set(entries.map((entry) => entry.description)).size).toBe(
      entries.length
    );
    for (const entry of entries) {
      expect(entry.title.trim()).not.toBe('');
      expect(entry.description.trim()).not.toBe('');
    }
    expect(Object.keys(roles[lang]).sort()).toEqual(Object.keys(enJobs).sort());
    const roleNames = Object.values(roles[lang]).map(
      (job) => `${job.title} (${job.region})`
    );
    expect(new Set(roleNames).size).toBe(roleNames.length);
    for (const slug of Object.keys(blogPosts))
      expect(dictionary).toHaveProperty(`blog/${slug}`);
  });
}

test('dictionary coverage includes every localized static page', () => {
  const root = 'app/[lang]';
  function check(directory: string) {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) check(path);
      if (entry.name !== 'page.tsx') continue;
      const route = relative(root, directory) || 'home';
      if (route.includes('[')) continue;
      expect(en).toHaveProperty(route);
      const source = readFileSync(path, 'utf8');
      const owner = source.includes('generateMetadata')
        ? source
        : readFileSync(join(directory, 'layout.tsx'), 'utf8');
      // Pages use one of the shared helpers in app/i18n/metadata.ts.
      expect(owner.replace(/\s+/g, ' ')).toMatch(
        new RegExp(
          `(pageMetadata|redirectStubMetadata|withSeo)\\( ?(params\\.)?lang, '${route}'`
        )
      );
    }
  }
  check(root);
});

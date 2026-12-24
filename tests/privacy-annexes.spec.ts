import { test, expect } from '@playwright/test';
import { countryAnnexes } from '../app/i18n/privacyAnnexes';

for (const lang of ['en', 'ja', 'ar', 'es']) {
  test(`${lang}: privacy policy shows the country annexes`, async ({
    page,
  }) => {
    await page.goto(`http://localhost:3000/${lang}/privacy-policy/`);
    for (const annex of countryAnnexes) {
      for (const version of annex.versions) {
        const block = page.locator(
          `#${annex.id}-${version.lang} [lang="${version.lang}"]`
        );
        await expect(block).toHaveAttribute('dir', version.dir);
        await expect(block.locator('h3')).toHaveCount(version.sections.length);
      }
    }
    // Every in-page link must have a target.
    const missing = await page
      .locator('a[href^="#"]')
      .evaluateAll((links) =>
        links
          .map((link) => link.getAttribute('href')!.slice(1))
          .filter((id) => id && !document.getElementById(id))
      );
    expect(missing).toEqual([]);
  });
}

test('both versions of each annex have the same structure', () => {
  for (const { versions } of countryAnnexes) {
    const [local, english] = versions.map((version) =>
      version.sections.map((section) => [
        section.paragraphs?.length ?? 0,
        section.list?.length ?? 0,
        section.after?.length ?? 0,
      ])
    );
    expect(local).toEqual(english);
  }
});

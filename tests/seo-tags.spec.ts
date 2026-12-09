import { test, expect } from '@playwright/test';

for (const route of ['/en/', '/ja/story/']) {
  test(`${route}: canonical, language alternates and social metadata`, async ({
    page,
  }) => {
    await page.goto(`http://localhost:3000${route}`);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `https://virufy.org${route}`
    );
    const alternates = page.locator('link[rel="alternate"][hreflang]');
    await expect(alternates).toHaveCount(5);
    for (const lang of ['en', 'ja', 'es', 'ar', 'x-default']) {
      await expect(
        page.locator(`link[rel="alternate"][hreflang="${lang}"]`)
      ).toHaveCount(1);
    }
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      'content',
      await page.title()
    );
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      'content',
      'summary_large_image'
    );
    if (route === '/en/') {
      await expect(
        page.locator('script[type="application/ld+json"]')
      ).toHaveCount(1);
    }
  });
}

for (const route of ['/robots.txt', '/sitemap.xml']) {
  test(`${route}: available in the served build`, async ({ request }) => {
    const response = await request.get(`http://localhost:3000${route}`);
    expect(response.status()).toBe(200);
  });
}

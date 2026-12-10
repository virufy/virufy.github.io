import { test, expect } from '@playwright/test';

for (const [lang, homeTitle, roleTitle, menuLabel] of [
  [
    'en',
    'AI-powered respiratory health screening',
    'Software Engineer',
    'Toggle navigation',
  ],
  [
    'ja',
    'AIによる呼吸器の健康スクリーニング',
    'ソフトウェアエンジニア',
    'メニューを開閉',
  ],
  [
    'es',
    'Evaluación de la salud respiratoria con IA',
    'Ingeniero de Software',
    'Abrir o cerrar el menú',
  ],
  [
    'ar',
    'فحص صحة الجهاز التنفسي بالذكاء الاصطناعي',
    'مهندس',
    'فتح أو إغلاق القائمة',
  ],
]) {
  test(`${lang}: distinct page and role metadata with localized image and menu labels`, async ({
    page,
  }) => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const route of [
      '',
      'story/',
      'join-us/',
      'join-us/1/',
      'join-us/2/',
    ]) {
      await page.goto(`http://localhost:3000/${lang}/${route}`);
      const title = await page.title();
      const description = await page
        .locator('meta[name="description"]')
        .getAttribute('content');
      expect(title).toContain('Virufy');
      expect(description).toBeTruthy();
      expect(titles.has(title)).toBe(false);
      expect(descriptions.has(description!)).toBe(false);
      titles.add(title);
      descriptions.add(description!);
      if (route === '') {
        expect(title).toBe(`${homeTitle} | Virufy`);
        await expect(
          page.getByRole('button', {
            name: menuLabel,
            exact: true,
            includeHidden: true,
          })
        ).toHaveCount(1);
        await expect(page.locator('img[src*="HealthPhone"]')).not.toHaveCount(
          0
        );
        for (const alt of await page
          .locator('img[src*="HealthPhone"]')
          .evaluateAll((images) =>
            images.map((image) => image.getAttribute('alt'))
          )) {
          expect(alt).toBeTruthy();
          if (lang !== 'en') expect(alt).not.toContain('Phone');
        }
      }
      if (route === 'join-us/1/') expect(title).toContain(roleTitle);
      if (route === 'story/') {
        const alt = await page
          .locator('img[src*="Amil-Award"]')
          .getAttribute('alt');
        expect(alt).toBeTruthy();
        expect(alt).not.toBe('Descriptive alt');
      }
    }
  });
}

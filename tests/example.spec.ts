import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('http://localhost:3000/en/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/AI-powered respiratory health screening \| Virufy/);
});

test('closed study page is shown at both study addresses', async ({ page }) => {
  for (const path of ['/study/index.html', '/study/welcome/index.html']) {
    await page.goto(`http://localhost:3000${path}`);
    await expect(page.getByRole('heading', { name: 'This study has closed' })).toBeVisible();
  }
});

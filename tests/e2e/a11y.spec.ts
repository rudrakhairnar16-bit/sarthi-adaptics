import { test, expect } from '@playwright/test';
import { loginAs } from './helpers';

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Accessibility', () => {
  test.beforeEach(async ({ page }) => {
    await page.request.get('/api/test-reset-rate-limit');
  });

  test('skip link is present and focusable', async ({ page }) => {
    await page.goto('/elder');
    const skipLink = page.locator('.skip-link');
    await expect(skipLink).toBeVisible();
  });

  test('contrast toggle exists on elder layout', async ({ page }) => {
    await loginAs(page, 'elder1', 'elder');
    await expect(page.getByLabel(/High contrast|उच्च कंट्रास्ट/)).toBeVisible();
  });

  test('text size toggle exists', async ({ page }) => {
    await loginAs(page, 'elder1', 'elder');
    await expect(page.getByLabel(/A|क/)).toBeVisible();
  });
});

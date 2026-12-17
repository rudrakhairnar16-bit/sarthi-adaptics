import { test, expect } from '@playwright/test';
import { loginAs } from './helpers';

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Caregiver flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.request.get('/api/test-reset-rate-limit');
  });

  test('caregiver dashboard loads with adherence and alerts', async ({ page }) => {
    await loginAs(page, 'caregiver1', 'caregiver');
    await expect(page).toHaveURL('/caregiver');
    await expect(page.getByRole('heading', { name: /Caregiver Dashboard/ })).toBeVisible();
    await expect(page.getByText(/Adherence/)).toBeVisible();
  });

  test('elder cannot access caregiver dashboard (role restriction)', async ({ page }) => {
    await loginAs(page, 'elder1', 'elder');
    // Middleware redirects elder away from /caregiver; navigation may abort on redirect.
    await page.goto('/caregiver').catch(() => {});
    await page.waitForURL('**/elder', { timeout: 10000 });
  });
});

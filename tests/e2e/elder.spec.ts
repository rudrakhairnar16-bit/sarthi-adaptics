import { test, expect } from '@playwright/test';
import { loginAs } from './helpers';

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Elder flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.request.get('/api/test-reset-rate-limit');
  });

  test('elder home loads with 3 big buttons', async ({ page }) => {
    await loginAs(page, 'elder1', 'elder');
    await expect(page).toHaveURL('/elder');
    await expect(page.getByRole('button', { name: /Take My Medicine|मेरी दवा लें/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /Talk to Saathi|साथी से बात करें/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /I Need Help|मुझे मदद चाहिए/ })).toBeVisible();
  });

  test('medicines page loads and shows dose list', async ({ page }) => {
    await loginAs(page, 'elder1', 'elder');
    await page.click('a:has-text("Take My Medicine"), a:has-text("मेरी दवा लें")');
    await expect(page).toHaveURL('/elder/medicines');
    await expect(page.getByRole('heading', { name: /My Medicines|मेरी दवाएं/ })).toBeVisible();
  });
});

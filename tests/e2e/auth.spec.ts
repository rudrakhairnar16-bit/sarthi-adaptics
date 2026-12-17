import { test, expect } from '@playwright/test';
import { loginAs, goToLogin } from './helpers';

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Auth flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.request.get('/api/test-reset-rate-limit');
  });

  test('login as elder redirects to elder dashboard', async ({ page }) => {
    await loginAs(page, 'elder1', 'elder');
    await expect(page).toHaveURL('/elder');
  });

  test('login as caregiver redirects to caregiver dashboard', async ({ page }) => {
    await loginAs(page, 'caregiver1', 'caregiver');
    await expect(page).toHaveURL('/caregiver');
  });

  test('invalid login shows error', async ({ page }) => {
    await goToLogin(page);
    await page.fill('input[name="userId"]', 'unknown');
    await page.selectOption('select[name="role"]', 'elder');
    await page.click('button:has-text("Sign In")');
    await expect(page.locator('.bg-red-50')).toContainText('Invalid');
  });

  test('register as new elder creates account and redirects to elder dashboard', async ({ page }) => {
    await page.context().clearCookies();
    let lastError: unknown = null;
    for (let attempt = 0; attempt < 5; attempt++) {
      await page.goto('/register?redirect=/elder');
      try {
        await page.waitForSelector('input[name="name"]', { state: 'visible', timeout: 6000 });
        break;
      } catch (err) {
        lastError = err;
      }
    }
    if (lastError) throw lastError;
    await page.fill('input[name="name"]', 'E2E Test Elder');
    await page.fill('input[name="userId"]', 'e2e-elder');
    await page.selectOption('select[name="role"]', 'elder');
    await page.click('button:has-text("Create Account")');
    await expect(page).toHaveURL('/elder');
  });

  test('register page shows validation error for existing user id', async ({ page }) => {
    await page.context().clearCookies();
    let lastError: unknown = null;
    for (let attempt = 0; attempt < 5; attempt++) {
      await page.goto('/register');
      try {
        await page.waitForSelector('input[name="name"]', { state: 'visible', timeout: 6000 });
        break;
      } catch (err) {
        lastError = err;
      }
    }
    if (lastError) throw lastError;
    await page.fill('input[name="name"]', 'Duplicate');
    await page.fill('input[name="userId"]', 'elder1');
    await page.selectOption('select[name="role"]', 'elder');
    await page.click('button:has-text("Create Account")');
    await expect(page.locator('.bg-red-50')).toContainText('already taken');
  });

  test('register link on login page navigates to register', async ({ page }) => {
    await page.context().clearCookies();
    await page.goto('/login');
    await page.waitForSelector('a:has-text("Register")', { state: 'visible', timeout: 6000 });
    await page.click('a:has-text("Register")');
    await page.waitForURL(/.*\/register/, { timeout: 6000 });
    await expect(page).toHaveURL(/.*\/register/);
  });
});

/**
 * Shared E2E helpers.
 * The /login form is rendered by a client component under turbopack dev and can
 * intermittently miss its first hydration after a sibling test loads a data
 * fetching dashboard, so navigation is retried until the input is visible.
 * Playwright retries (see playwright.config.ts) cover the occasional race.
 */

import { Page } from '@playwright/test';

const USER_ID_SELECTOR = 'input[name="userId"]';
const ROLE_SELECTOR = 'select[name="role"]';
const SUBMIT_SELECTOR = 'button:has-text("Sign In")';

export async function goToLogin(page: Page): Promise<void> {
  await page.context().clearCookies();
  let lastError: unknown = null;
  for (let attempt = 0; attempt < 5; attempt++) {
    await page.goto('/login');
    try {
      await page.waitForSelector(USER_ID_SELECTOR, { state: 'visible', timeout: 6000 });
      return;
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError ?? new Error(`login form did not hydrate; current URL: ${page.url()}`);
}

export async function loginAs(page: Page, userId: string, role: string): Promise<void> {
  await goToLogin(page);
  await page.fill(USER_ID_SELECTOR, userId);
  await page.selectOption(ROLE_SELECTOR, role);
  await page.click(SUBMIT_SELECTOR);
}

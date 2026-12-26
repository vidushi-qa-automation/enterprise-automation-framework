import { test, expect } from '@playwright/test';

test.describe('TodoMVC demo - core user journeys', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc/');
  });

  test('allows a user to add a task', async ({ page }) => {
    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('Validate order confirmation workflow');
    await input.press('Enter');

    await expect(page.getByText('Validate order confirmation workflow')).toBeVisible();
    await expect(page.locator('.todo-count')).toContainText('1');
  });

  test('allows a user to complete a task', async ({ page }) => {
    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('Review API response');
    await input.press('Enter');

    await page.getByRole('checkbox', { name: 'Toggle Todo' }).check();
    await expect(page.locator('.todo-list li')).toHaveClass(/completed/);
  });
});

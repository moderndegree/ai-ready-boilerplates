import { expect, test } from '@playwright/test';

test.describe('Smoke Tests', () => {
  test('should load the home page', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/React/i);
  });

  test('should display the main heading', async ({ page }) => {
    await page.goto('/');
    const heading = page.getByRole('heading', { level: 1 });
    await expect(heading).toBeVisible();
  });

  test('should have a working counter button', async ({ page }) => {
    await page.goto('/');
    const button = page.getByRole('button', { name: /count/i });
    await expect(button).toBeVisible();

    await button.click();
    await expect(button).toHaveText(/count:\s*1/i);
  });
});

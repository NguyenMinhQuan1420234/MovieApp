import { expect, test } from '@playwright/test';

test('the app opens and the tab bar leads to Search', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByPlaceholder('Search for a movie')).toBeVisible();
  await page.getByRole('tab').nth(1).click();
  await expect(page).toHaveURL(/\/search$/);
});

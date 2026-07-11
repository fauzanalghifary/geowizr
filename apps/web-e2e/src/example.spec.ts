import { test, expect } from '@playwright/test';

test('introduces the GeoWizr field guide', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/GeoWizr/);
  await expect(
    page.getByRole('heading', { name: 'Read the road. Place the world.' }),
  ).toBeVisible();
});

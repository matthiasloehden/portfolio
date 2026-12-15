import { createDefaultDisplayPreferences } from '@/domain/displayPreferences/defaults';
import { encodeDisplayPreferences } from '@/domain/displayPreferences/schema';
import { DISPLAY_PREFERENCES_STORAGE_KEY } from '@/domain/displayPreferences/versioning';

import { appPath, expect, test, waitForApp } from './support/app-test';

test.use({ seedPreferences: false, locale: 'en-US', colorScheme: 'light' });

test('a fresh visitor receives the product defaults through hydration', async ({ page }) => {
  await page.goto(appPath('/'));
  await waitForApp(page);

  const root = page.locator('html');
  await expect(root).toHaveAttribute('lang', 'en-US');
  await expect(root).toHaveAttribute('data-theme', 'dark');
  await expect(root).toHaveAttribute('data-theme-preset', 'arctic');
  await expect(root).toHaveAttribute('data-theme-preset-preference', 'auto');
  await expect(root).toHaveAttribute('data-display-font', 'barlow-condensed');
  await expect(root).toHaveAttribute('data-body-font', 'inter');
  await expect(page.locator('.wave-background.background-scene-active')).toBeVisible();
  await expect
    .poll(() =>
      page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), DISPLAY_PREFERENCES_STORAGE_KEY),
    )
    .toEqual(encodeDisplayPreferences(createDefaultDisplayPreferences()));
});

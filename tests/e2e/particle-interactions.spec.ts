import { createDefaultDisplayPreferences } from '@/domain/displayPreferences/defaults';
import { encodeDisplayPreferences } from '@/domain/displayPreferences/schema';

import { appPath, expect, test, waitForApp } from './support/app-test';

test.use({ seedPreferences: false });

test('keeps native touch scrolling and tapping available over the particle canvas', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Uses the mobile Chromium touch-input path');
  const defaults = createDefaultDisplayPreferences();
  await page.addInitScript(
    (preferences) => {
      localStorage.setItem('portfolio-display-preferences', JSON.stringify(preferences));
    },
    encodeDisplayPreferences({
      ...defaults,
      backgroundPreference: 'particles',
      backgroundPerformance: { mode: 'low', showStats: false },
    }),
  );
  await page.goto(appPath('/personal'));
  await waitForApp(page);
  const scene = page.locator('.particle-background.background-scene-active');
  await expect(scene).toBeVisible();
  await expect(scene).not.toHaveAttribute('data-particle-error');
  const canvas = await scene.locator('canvas').elementHandle();
  if (!canvas) throw new Error('The particle scene has no canvas');
  const viewport = page.viewportSize();
  if (!viewport) throw new Error('The mobile viewport is unavailable');
  const client = await page.context().newCDPSession(page);
  try {
    const startY = viewport.height * 0.8;
    await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 10, y: startY }] });
    for (let step = 1; step <= 12; step += 1) {
      await client.send('Input.dispatchTouchEvent', {
        type: 'touchMove',
        touchPoints: [{ x: 10, y: startY - step * 25 }],
      });
      await page.evaluate(() => new Promise<number>((resolve) => requestAnimationFrame(resolve)));
    }
    await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
    await page.touchscreen.tap(10, viewport.height / 2);
    await expect(scene).not.toHaveAttribute('data-particle-error');
    expect(await canvas.evaluate((element) => element.isConnected)).toBe(true);
  } finally {
    await client.detach();
  }
});

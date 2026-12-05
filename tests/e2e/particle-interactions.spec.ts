import { createDefaultDisplayPreferences } from '@/domain/displayPreferences/defaults';
import { encodeDisplayPreferences } from '@/domain/displayPreferences/schema';

import { appPath, expect, test, waitForApp } from './support/app-test';
import { expandSettingsAccordion, openDisplaySettings } from './support/display-settings';
import { installParticleRenderProbe, readParticleRenderProbe } from './support/particle-rendering';

test.use({ seedPreferences: false });

test('distinguishes native touch scrolling from tap attraction and lets the impulse decay', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'Uses the mobile Chromium touch-input path');
  const defaults = createDefaultDisplayPreferences();
  await page.addInitScript(
    (preferences) => {
      localStorage.setItem('portfolio-display-preferences', JSON.stringify(preferences));
    },
    encodeDisplayPreferences({
      ...defaults,
      backgroundPreference: 'particles',
      backgroundPerformance: { mode: 'low', showStats: true },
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
  const clickPull = page
    .locator('aside dt')
    .filter({ hasText: /^Click pull$/ })
    .locator('+ dd');
  const scrollVelocity = page
    .locator('aside dt')
    .filter({ hasText: /^Scroll velocity$/ })
    .locator('+ dd');
  await expect(clickPull).toHaveText('0.00');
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
    await expect.poll(async () => Math.abs(Number(await scrollVelocity.textContent()))).toBeGreaterThan(0);
    await expect(clickPull).toHaveText('0.00');
    await page.touchscreen.tap(10, viewport.height / 2);
    await expect.poll(async () => Number(await clickPull.textContent())).toBeGreaterThan(0.1);
    await expect.poll(async () => Number(await clickPull.textContent())).toBeLessThan(0.02);
    await expect(scene).not.toHaveAttribute('data-particle-error');
    expect(await canvas.evaluate((element) => element.isConnected)).toBe(true);
  } finally {
    await client.detach();
  }
});

for (const pauseReason of ['disabled animations', 'reduced motion'] as const) {
  test(`redraws particle appearance with ${pauseReason} without advancing the simulation`, async ({ page }) => {
    const defaults = createDefaultDisplayPreferences();
    await installParticleRenderProbe(page);
    if (pauseReason === 'reduced motion') await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript(
      (preferences) => {
        localStorage.setItem('portfolio-display-preferences', JSON.stringify(preferences));
      },
      encodeDisplayPreferences({
        ...defaults,
        backgroundPreference: 'particles',
        backgroundPerformance: { mode: 'low', showStats: false },
        backgroundAnimations:
          pauseReason === 'disabled animations'
            ? { idle: false, cursorMovement: false, cursorClick: false, scroll: false }
            : defaults.backgroundAnimations,
      }),
    );
    await page.goto(appPath('/personal'));
    await waitForApp(page);
    await expect(page.locator('.particle-background')).not.toHaveAttribute('data-particle-error');
    await expect.poll(async () => (await readParticleRenderProbe(page)).opacity).toBeCloseTo(0.32);

    const dialog = await openDisplaySettings(page);
    await dialog.getByRole('button', { name: 'Advanced background settings', exact: true }).click();
    await expandSettingsAccordion(dialog, 'Appearance');
    const before = await readParticleRenderProbe(page);
    const opacity = dialog.getByRole('spinbutton', { name: 'Particle opacity value' });
    await opacity.fill('0.12');
    await opacity.press('Tab');
    await expect.poll(async () => (await readParticleRenderProbe(page)).opacity).toBeCloseTo(0.12);
    const size = dialog.getByRole('spinbutton', { name: 'Particle size value' });
    await size.fill('2.5');
    await size.press('Tab');
    await expect.poll(async () => (await readParticleRenderProbe(page)).pointSize).toBe(2.5);

    const after = await readParticleRenderProbe(page);
    expect(after.displayFrames).toBeGreaterThanOrEqual(before.displayFrames + 2);
    expect(after.computePasses).toBe(before.computePasses);
    await page.evaluate(async () => {
      for (let frame = 0; frame < 4; frame += 1) {
        await new Promise<number>((resolve) => requestAnimationFrame(resolve));
      }
    });
    expect(await readParticleRenderProbe(page)).toEqual(after);
  });
}

import { streamingCase } from '@/data/content/en/academic';
import { hardwareSection } from '@/data/content/en/personal';

import { appPath, expect, getDisplayHeadingText, test, waitForApp } from './support/app-test';

test.describe('Motion preferences and scroll reveal', () => {
  test('reveals content again whenever it re-enters the viewport', async ({ page }) => {
    await page.goto(appPath('/academic'));
    await waitForApp(page);

    const target = page.locator(`#${streamingCase.id} header [data-reveal="up"]`).first();
    await expect(target).not.toHaveClass(/is-revealed/);

    await target.scrollIntoViewIfNeeded();
    await expect(target).toHaveClass(/is-revealed/);
    await expect(target).toHaveCSS('opacity', '1');

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await expect(target).not.toHaveClass(/is-revealed/);

    await target.scrollIntoViewIfNeeded();
    await expect(target).toHaveClass(/is-revealed/);
  });

  test('shows reveal content immediately when reduced motion is requested', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(appPath('/personal'));
    await waitForApp(page);

    await expect.poll(() => page.locator('[data-reveal]:not(.is-revealed)').count()).toBe(0);
    await expect(
      page.getByRole('heading', { name: getDisplayHeadingText(hardwareSection.title), exact: true }),
    ).toBeAttached();
  });
});

test('responds to motion changes in both directions and keeps new route content visible', async ({ page }) => {
  await page.goto(appPath('/academic'));
  await waitForApp(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect.poll(() => page.locator('[data-reveal]:not(.is-revealed)').count()).toBe(0);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const target = page.locator(`#${streamingCase.id} header [data-reveal="up"]`).first();
  await target.scrollIntoViewIfNeeded();
  await expect(target).toHaveClass(/is-revealed/);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page
    .getByRole('link', { name: /Personal/ })
    .first()
    .click();
  await expect.poll(() => page.locator('[data-reveal]:not(.is-revealed)').count()).toBe(0);
});

test('uses component delays and resets nested reveal defaults', async ({ page }) => {
  await page.goto(appPath('/'));
  await waitForApp(page);
  const delayed = page.locator('[data-reveal][class*="--reveal-delay"]').first();
  await expect(delayed).toBeAttached();
  await expect
    .poll(() => delayed.evaluate((element) => getComputedStyle(element).getPropertyValue('--reveal-delay').trim()))
    .not.toBe('0ms');
});

import type { Page } from '@playwright/test';

import { streamingCase } from '@/data/content/en/academic';
import { hardwareSection, personalHero } from '@/data/content/en/personal';

import { appPath, expect, getDisplayHeadingText, test, waitForApp } from './support/app-test';

async function expectReducedMotionContent(page: Page): Promise<void> {
  await expect
    .poll(() =>
      page.locator('[data-reveal]').evaluateAll((elements) =>
        elements.flatMap((element) => {
          const style = getComputedStyle(element);
          return element.classList.contains('is-revealed') && style.opacity === '1' && style.filter === 'none'
            ? []
            : [
                {
                  tag: element.tagName,
                  id: element.id,
                  text: element.textContent?.trim().slice(0, 100),
                  classes: element.className,
                  opacity: style.opacity,
                  filter: style.filter,
                },
              ];
        }),
      ),
    )
    .toEqual([]);
}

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

    await expectReducedMotionContent(page);
    await expect(
      page.getByRole('heading', { name: getDisplayHeadingText(hardwareSection.title), exact: true }),
    ).toBeAttached();
  });
});

test('responds to motion changes in both directions and keeps new route content visible', async ({ page }) => {
  await page.goto(appPath('/academic'));
  await waitForApp(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expectReducedMotionContent(page);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const target = page.locator(`#${streamingCase.id} header [data-reveal="up"]`).first();
  await target.scrollIntoViewIfNeeded();
  await expect(target).toHaveClass(/is-revealed/);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page
    .getByRole('link', { name: /Personal/ })
    .first()
    .click();
  await expect(page).toHaveURL((url) => url.pathname === appPath('/personal'));
  await expect(page.getByRole('heading', { level: 1, name: getDisplayHeadingText(personalHero.title) })).toBeVisible();
  await expectReducedMotionContent(page);
});

test('preserves the registered header reveal state when its class attribute is replaced', async ({ page }) => {
  await page.goto(appPath('/academic'));
  await waitForApp(page);
  const header = page.getByRole('banner');
  await expect(header).toHaveAttribute('data-reveal-bound', 'true');
  for (const reducedMotion of ['no-preference', 'reduce'] as const) {
    await page.emulateMedia({ reducedMotion });
    await expect(header).toHaveClass(/is-revealed/);
    await header.evaluate((element) => {
      // Reproduce Vue replacing the retained header's class attribute during navigation.
      element.setAttribute('class', (element.getAttribute('class') ?? '').replace(/\bis-revealed\b/g, '').trim());
    });
    await expect(header).toHaveClass(/is-revealed/);
    await expect(header).toHaveCSS('opacity', '1');
  }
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

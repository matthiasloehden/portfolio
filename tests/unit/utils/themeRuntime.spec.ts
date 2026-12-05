import { afterEach, expect, it, vi } from 'vitest';

import { createDefaultThemeSettings } from '@/domain/themes/settings';
import { applyThemeToDocument } from '@/utils/themeRuntime';

vi.mock('@/utils/googleFonts', () => ({ syncSelectedGoogleFonts: vi.fn() }));
afterEach(() => vi.unstubAllGlobals());

it('prevents an older asynchronous transition from overwriting the latest theme', () => {
  const callbacks: (() => void)[] = [];
  const root = { dataset: { theme: 'dark', themePreset: 'arctic' }, style: { setProperty: vi.fn() } };
  vi.stubGlobal('document', {
    documentElement: root,
    startViewTransition: (apply: () => void) => callbacks.push(apply),
  });
  vi.stubGlobal('window', { matchMedia: () => ({ matches: false }), dispatchEvent: vi.fn() });
  vi.stubGlobal('CustomEvent', class {});
  applyThemeToDocument(createDefaultThemeSettings(), 'light', 'crimson', true);
  applyThemeToDocument(createDefaultThemeSettings(), 'dark', 'teal', true);
  callbacks[1]?.();
  callbacks[0]?.();
  expect(root.dataset).toMatchObject({ theme: 'dark', themePreset: 'teal' });
});

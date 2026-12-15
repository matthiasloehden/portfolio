import { Script } from 'node:vm';
import { describe, expect, it } from 'vitest';

import { BACKGROUND_SETTINGS_PERSISTENCE_POLICY } from '@/config/backgrounds/settingsRegistry';
import { THEME_COLOR_CONTROLS } from '@/config/themes/definitions';
import { resolveThemePreset } from '@/config/themes/selection';
import { createDefaultDisplayPreferences } from '@/domain/displayPreferences/defaults';
import { decodeDisplayPreferences, encodeDisplayPreferences } from '@/domain/displayPreferences/schema';
import { resolveThemePalette } from '@/domain/themes/settings';
import { createThemeInitializationScript } from '@/utils/themeInitialization';

describe('theme initialization script', () => {
  it('emits valid JavaScript', () => {
    expect(() => new Script(createThemeInitializationScript())).not.toThrow();
  });
});

function executeBootstrap(value: unknown, path = '/de/work', themePreference: string | null = null, systemDark = true) {
  const properties: Record<string, string> = {};
  const dataset: Record<string, string> = {};
  const element = () => ({
    setAttribute() {},
    getAttribute() {
      return null;
    },
    remove() {},
  });
  const document = {
    documentElement: {
      dataset,
      style: {
        setProperty: (key: string, value: string) => {
          properties[key] = value;
        },
      },
    },
    head: { querySelector: () => null, querySelectorAll: () => [], append() {} },
    createElement: element,
  };
  new Script(createThemeInitializationScript()).runInNewContext({
    document,
    location: { pathname: path },
    matchMedia: () => ({ matches: systemDark }),
    Math: Object.assign(Object.create(Math), { random: () => 0.3 }),
    localStorage: {
      getItem: (key: string) => (key === 'portfolio-display-preferences' ? JSON.stringify(value) : themePreference),
    },
  });
  return { dataset, properties };
}

it.each([1, 2, 3, 4, 99])('matches runtime acceptance and resolution for version %i', (version) => {
  const preferences = createDefaultDisplayPreferences();
  preferences.themeSettings.preset = 'crimson';
  preferences.themeSettings.colorOverrides.dark.primary = '#ABCDEF';
  const stored = { ...encodeDisplayPreferences(preferences), version };
  const runtime =
    decodeDisplayPreferences(stored, BACKGROUND_SETTINGS_PERSISTENCE_POLICY)?.preferences ??
    createDefaultDisplayPreferences();
  const preset = resolveThemePreset('/de/work', runtime.themeSettings.preset, 0.3);
  const bootstrap = executeBootstrap(stored);
  expect(bootstrap.dataset.theme).toBe('dark');
  expect(bootstrap.dataset.themePreset).toBe(preset);
  expect(bootstrap.dataset.displayFont).toBe(runtime.themeSettings.fonts.display);
  const palette = resolveThemePalette(runtime.themeSettings, 'dark', preset);
  for (const control of THEME_COLOR_CONTROLS)
    expect(bootstrap.properties[control.cssVariable]).toBe(palette[control.key]);
});

it('rejects a partial current document before applying its theme', () => {
  expect(executeBootstrap({ version: 4, themeSettings: { preset: 'crimson' } }).dataset.themePreset).toBe('crimson');
});

it.each(['auto', 'random'] as const)('matches %s resolution and selected fonts with a stable seed', (preference) => {
  const preferences = createDefaultDisplayPreferences();
  preferences.themeSettings.preset = preference;
  preferences.themeSettings.fonts = { display: 'oswald', body: 'lora' };
  const stored = encodeDisplayPreferences(preferences);
  for (const path of ['/', '/de/work', '/fr/academic/', '/personal']) {
    const bootstrap = executeBootstrap(stored, path);
    expect(bootstrap.dataset.themePreset).toBe(resolveThemePreset(path, preference, 0.3));
    expect(bootstrap.dataset.displayFont).toBe('oswald');
    expect(bootstrap.dataset.bodyFont).toBe('lora');
  }
});

it.each([
  ['system', true, 'dark'],
  ['system', false, 'light'],
  ['light', true, 'light'],
  ['invalid', false, 'dark'],
] as const)('resolves mode %s with system dark=%s', (preference, systemDark, expectedMode) => {
  expect(executeBootstrap(null, '/', preference, systemDark).dataset.theme).toBe(expectedMode);
});

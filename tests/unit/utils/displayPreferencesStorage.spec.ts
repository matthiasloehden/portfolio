import { describe, expect, it } from 'vitest';

import { createDefaultDisplayPreferences } from '@/domain/displayPreferences/defaults';
import {
  DISPLAY_PREFERENCES_STORAGE_KEY,
  DISPLAY_PREFERENCES_VERSION,
  THEME_PREFERENCE_STORAGE_KEY,
} from '@/domain/displayPreferences/versioning';
import { createDefaultThemeSettings } from '@/domain/themes/settings';
import {
  createDisplayPreferencesStorage,
  type DisplayPreferencesStorageAdapter,
} from '@/utils/displayPreferencesStorage';

import { MemoryStorage } from '../support/MemoryStorage';

describe('display preferences storage', () => {
  it('materializes and persists the default document when storage is empty', () => {
    const adapter = new MemoryStorage();
    const storage = createDisplayPreferencesStorage(adapter);

    expect(storage.readPreferences()).toEqual(createDefaultDisplayPreferences());
    expect(JSON.parse(adapter.getItem(DISPLAY_PREFERENCES_STORAGE_KEY) ?? '')).toMatchObject({
      version: DISPLAY_PREFERENCES_VERSION,
      backgroundPreference: 'auto',
    });
  });

  it('upgrades version one documents without inventing theme settings', () => {
    const adapter = new MemoryStorage();
    const defaults = createDefaultDisplayPreferences();
    adapter.setItem(
      DISPLAY_PREFERENCES_STORAGE_KEY,
      JSON.stringify({
        version: 1,
        ...defaults,
        themeSettings: { preset: 'crimson' },
      }),
    );

    const preferences = createDisplayPreferencesStorage(adapter).readPreferences();
    const rewritten = JSON.parse(adapter.getItem(DISPLAY_PREFERENCES_STORAGE_KEY) ?? '');

    expect(preferences.themeSettings).toEqual(createDefaultThemeSettings());
    expect(rewritten.version).toBe(DISPLAY_PREFERENCES_VERSION);
    expect(rewritten.themeSettings).toEqual(createDefaultThemeSettings());
  });

  it('persists a migrated document before removing consumed legacy keys', () => {
    const adapter = new MemoryStorage();
    adapter.setItem('portfolio-background', 'wave');

    const preferences = createDisplayPreferencesStorage(adapter).readPreferences();

    expect(preferences.backgroundPreference).toBe('wave');
    expect(adapter.getItem('portfolio-background')).toBeNull();
    expect(JSON.parse(adapter.getItem(DISPLAY_PREFERENCES_STORAGE_KEY) ?? '').version).toBe(
      DISPLAY_PREFERENCES_VERSION,
    );
  });

  it('stores non-default theme modes and omits the default mode', () => {
    const adapter = new MemoryStorage();
    const storage = createDisplayPreferencesStorage(adapter);

    storage.writeThemePreference('system');
    expect(storage.readThemePreference()).toBe('system');
    expect(adapter.getItem(THEME_PREFERENCE_STORAGE_KEY)).toBe('system');

    storage.writeThemePreference('dark');
    expect(storage.readThemePreference()).toBe('dark');
    expect(adapter.getItem(THEME_PREFERENCE_STORAGE_KEY)).toBeNull();
  });

  it('degrades to defaults when browser policies deny every storage operation', () => {
    const deniedStorage: DisplayPreferencesStorageAdapter = {
      getItem: () => {
        throw new Error('denied');
      },
      setItem: () => {
        throw new Error('denied');
      },
      removeItem: () => {
        throw new Error('denied');
      },
    };
    const storage = createDisplayPreferencesStorage(deniedStorage);

    expect(storage.readThemePreference()).toBe('dark');
    expect(storage.readPreferences()).toEqual(createDefaultDisplayPreferences());
    expect(() => storage.writePreferences(createDefaultDisplayPreferences())).not.toThrow();
    expect(() => storage.clear()).not.toThrow();
  });
});

it('preserves legacy values when migration cannot persist its replacement', () => {
  const original = new MemoryStorage();
  original.setItem('portfolio-background', 'triangles');
  const denied: DisplayPreferencesStorageAdapter = {
    getItem: (key) => original.getItem(key),
    removeItem: (key) => original.removeItem(key),
    setItem: () => {
      throw new Error('quota exceeded');
    },
  };
  expect(createDisplayPreferencesStorage(denied).readPreferences().backgroundPreference).toBe('triangles');
  expect(original.getItem('portfolio-background')).toBe('triangles');
  expect(createDisplayPreferencesStorage(original).readPreferences().backgroundPreference).toBe('triangles');
  expect(original.getItem('portfolio-background')).toBeNull();
});

it('preserves unsupported future documents until an explicit reset', () => {
  const adapter = new MemoryStorage();
  const future = JSON.stringify({ version: DISPLAY_PREFERENCES_VERSION + 1, future: 'keep' });
  adapter.setItem(DISPLAY_PREFERENCES_STORAGE_KEY, future);
  const storage = createDisplayPreferencesStorage(adapter);
  expect(storage.readPreferences()).toEqual(createDefaultDisplayPreferences());
  storage.writePreferences(createDefaultDisplayPreferences());
  expect(adapter.getItem(DISPLAY_PREFERENCES_STORAGE_KEY)).toBe(future);
  storage.clear();
  storage.writePreferences(createDefaultDisplayPreferences());
  expect(JSON.parse(adapter.getItem(DISPLAY_PREFERENCES_STORAGE_KEY) ?? '').version).toBe(DISPLAY_PREFERENCES_VERSION);
});

import { describe, expect, it } from 'vitest';

import { getBackgroundSettingControls } from '@/config/backgrounds/settingsRegistry';
import { SUPPORTED_LOCALES } from '@/config/locales';
import { loadPortfolioContent } from '@/data/content';
import { BACKGROUND_IDS } from '@/types/background';

import de from '../../../i18n/locales/de';
import en from '../../../i18n/locales/en';
import es from '../../../i18n/locales/es';
import fr from '../../../i18n/locales/fr';
import itMessages from '../../../i18n/locales/it';
import pl from '../../../i18n/locales/pl';

const messages = { de, en, es, fr, it: itMessages, pl };

function leaves(value: unknown, prefix = '', result: Record<string, string> = {}): Record<string, string> {
  if (typeof value === 'string') result[prefix] = value;
  else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) leaves(child, prefix ? `${prefix}.${key}` : key, result);
  }
  return result;
}

function stableContent(value: unknown, prefix = '', result: Record<string, unknown> = {}): Record<string, unknown> {
  if (!value || typeof value !== 'object') return result;
  for (const [key, child] of Object.entries(value)) {
    const path = `${prefix}.${key}`;
    if (['id', 'titleId', 'href', 'to', 'number'].includes(key)) result[path] = child;
    else stableContent(child, path, result);
  }
  return result;
}

const placeholders = (value: string) => [...value.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort();
const optionalControls = new Set(
  BACKGROUND_IDS.flatMap((scene) =>
    getBackgroundSettingControls(scene).flatMap((control) =>
      ['label', 'description'].map((field) => `display.background.controls.${scene}.${control.key}.${field}`),
    ),
  ),
);

describe.each(SUPPORTED_LOCALES)('%s localization contracts', (locale) => {
  it('preserves shared UI keys and interpolation placeholders', () => {
    const reference = leaves(en);
    const translated = leaves(messages[locale]);
    for (const [key, value] of Object.entries(reference)) {
      expect(Object.hasOwn(translated, key), `${locale}: missing ${key}`).toBe(true);
      expect(placeholders(translated[key] ?? ''), `${locale}: placeholders in ${key}`).toEqual(placeholders(value));
    }
    for (const key of Object.keys(translated)) {
      expect(key in reference || optionalControls.has(key), `${locale}: unsupported UI key ${key}`).toBe(true);
    }
  });

  it('preserves page exports, stable IDs, ordering and non-translatable targets', async () => {
    const reference = await loadPortfolioContent('en');
    const translated = await loadPortfolioContent(locale);
    expect(Object.keys(translated).sort()).toEqual(Object.keys(reference).sort());
    for (const page of ['home', 'work', 'academic', 'personal'] as const) {
      expect(Object.keys(translated[page]).sort(), `${locale}: ${page} exports`).toEqual(
        Object.keys(reference[page]).sort(),
      );
    }
    expect(stableContent(translated)).toEqual(stableContent(reference));
  });
});

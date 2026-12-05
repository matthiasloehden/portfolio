import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import {
  DEFAULT_THEME_PRESET_ID,
  THEME_COLOR_CONTROLS,
  THEME_PRESETS,
  getThemePreset,
} from '@/config/themes/definitions';
import { THEME_COLOR_TOKENS, THEME_MODES, THEME_PRESET_IDS } from '@/types/theme';

function colorChannels(color: string): number[] {
  if (color.startsWith('#'))
    return [1, 3, 5]
      .map((offset) => Number.parseInt(color.slice(offset, offset + 2), 16))
      .concat(color.length === 9 ? Number.parseInt(color.slice(7, 9), 16) / 255 : 1);
  const channels = color.match(/[\d.]+/g)?.map(Number) ?? [];
  return channels.length === 3 ? [...channels, 1] : channels;
}

describe('theme registry contracts', () => {
  it('declares every theme and semantic token', () => {
    expect(THEME_PRESETS.map((preset) => preset.id).sort()).toEqual([...THEME_PRESET_IDS].sort());
    expect(THEME_COLOR_CONTROLS.map((control) => control.key).sort()).toEqual([...THEME_COLOR_TOKENS].sort());
    for (const preset of THEME_PRESETS)
      for (const mode of THEME_MODES) {
        expect(Object.keys(preset.palettes[mode]).sort()).toEqual([...THEME_COLOR_TOKENS].sort());
        for (const token of THEME_COLOR_TOKENS)
          expect(preset.palettes[mode][token]).toMatch(/^#[\da-f]{6}(?:[\da-f]{2})?$/i);
      }
  });

  it.each(THEME_MODES)('keeps the initial %s CSS fallback equivalent to the default palette', (mode) => {
    const css = readFileSync(new URL('../../../app/assets/style/theme.css', import.meta.url), 'utf8');
    const block =
      mode === 'dark'
        ? /:root\s*\{([^}]+)\}/.exec(css)?.[1]
        : /:root\[data-theme='light'\]\s*\{([^}]+)\}/.exec(css)?.[1];
    expect(block).toBeDefined();
    const palette = getThemePreset(DEFAULT_THEME_PRESET_ID).palettes[mode];
    for (const control of THEME_COLOR_CONTROLS) {
      const value = new RegExp(`${control.cssVariable}:\\s*([^;]+);`).exec(block ?? '')?.[1];
      expect(value, control.cssVariable).toBeDefined();
      const actual = colorChannels(value?.trim() ?? '');
      const expected = colorChannels(palette[control.key]);
      expect(actual).toHaveLength(4);
      for (let channel = 0; channel < 4; channel += 1) {
        // CSS decimal alpha and byte-encoded alpha can differ by less than one quantization step.
        expect(actual[channel]).toBeCloseTo(expected[channel] ?? NaN, channel === 3 ? 2 : 5);
      }
    }
  });
});

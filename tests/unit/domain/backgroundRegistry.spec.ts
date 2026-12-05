import { describe, expect, it } from 'vitest';

import { BACKGROUND_SETTINGS_REGISTRY, getDefaultBackgroundSettings } from '@/config/backgrounds/settingsRegistry';
import { BACKGROUND_IDS } from '@/types/background';

describe('background registry contracts', () => {
  it('registers every scene exactly once', () => {
    expect(Object.keys(BACKGROUND_SETTINGS_REGISTRY).sort()).toEqual([...BACKGROUND_IDS].sort());
  });

  it.each(BACKGROUND_IDS)('%s has complete controls and valid runtime-bounded defaults and presets', (scene) => {
    const controls = BACKGROUND_SETTINGS_REGISTRY[scene].controls;
    const keys = controls.map((control) => control.key);
    expect(new Set(keys).size).toBe(keys.length);
    expect([...keys].sort()).toEqual(Object.keys(getDefaultBackgroundSettings(scene)).sort());
    for (const control of controls) {
      expect(control.label.trim(), `${scene}.${control.key}`).not.toBe('');
      if (control.type === 'boolean') {
        expect(typeof control.defaultValue).toBe('boolean');
        continue;
      }
      expect(control.recommended.min).toBeLessThanOrEqual(control.recommended.max);
      expect(control.recommended.step).toBeGreaterThan(0);
      expect(control.runtime.min).toBeLessThanOrEqual(control.runtime.max);
      for (const value of [control.defaultValue, ...Object.values(control.presetValues ?? {})]) {
        expect(Number.isFinite(value), `${scene}.${control.key}`).toBe(true);
        expect(value).toBeGreaterThanOrEqual(control.runtime.min);
        expect(value).toBeLessThanOrEqual(control.runtime.max);
        if (control.runtime.integer) expect(Number.isInteger(value)).toBe(true);
      }
    }
  });
});

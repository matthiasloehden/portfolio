import {
  createDefaultBackgroundAnimationSettings,
  createDefaultBackgroundPerformanceSettings,
} from '@/domain/backgrounds/preferences';
import { createBackgroundSettingOverrides } from '@/domain/backgrounds/settingOverrides';
import { createDefaultThemeSettings } from '@/domain/themes/settings';
import { DEFAULT_THEME_PREFERENCE, type DisplayPreferencesState, type ThemePreference } from '@/types/display';

/** One default policy serves reset, dirty-state detection and persistence fallbacks. */
export function createDefaultDisplayPreferences(): DisplayPreferencesState {
  return {
    themeSettings: createDefaultThemeSettings(),
    backgroundPreference: 'auto',
    backgroundAnimations: createDefaultBackgroundAnimationSettings(),
    backgroundPerformance: createDefaultBackgroundPerformanceSettings(),
    backgroundSettingOverrides: createBackgroundSettingOverrides(),
  };
}

export function hasCustomDisplayPreferences(
  preferences: DisplayPreferencesState,
  themePreference: ThemePreference,
): boolean {
  const defaults = createDefaultDisplayPreferences();

  if (themePreference !== DEFAULT_THEME_PREFERENCE) return true;
  if (preferences.themeSettings.preset !== defaults.themeSettings.preset) return true;
  if (preferences.themeSettings.fonts.display !== defaults.themeSettings.fonts.display) return true;
  if (preferences.themeSettings.fonts.body !== defaults.themeSettings.fonts.body) return true;

  for (const overrides of Object.values(preferences.themeSettings.colorOverrides)) {
    if (Object.keys(overrides).length > 0) return true;
  }

  if (preferences.backgroundPreference !== defaults.backgroundPreference) return true;

  for (const animation of Object.keys(
    defaults.backgroundAnimations,
  ) as (keyof typeof defaults.backgroundAnimations)[]) {
    if (preferences.backgroundAnimations[animation] !== defaults.backgroundAnimations[animation]) return true;
  }

  if (preferences.backgroundPerformance.mode !== defaults.backgroundPerformance.mode) return true;
  if (preferences.backgroundPerformance.showStats !== defaults.backgroundPerformance.showStats) return true;

  return Object.values(preferences.backgroundSettingOverrides).some((overrides) => Object.keys(overrides).length > 0);
}

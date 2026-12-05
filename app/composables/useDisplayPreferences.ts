/**
 * Owns reactive display preferences and browser-only side effects.
 *
 * Persistence parsing and migrations stay in displayPreferencesStorage, while
 * scene-specific setting rules stay in the background settings registry. This
 * composable only coordinates Vue state, DOM effects and user actions.
 */

import { resolveBackground } from '@/config/backgrounds/selection';
import { resolveThemePreset } from '@/config/themes/selection';
import {
  createBackgroundAnimationSettings,
  createDefaultBackgroundAnimationSettings,
  createDefaultBackgroundPerformanceSettings,
} from '@/domain/backgrounds/preferences';
import {
  createBackgroundSettingOverrides,
  removeBackgroundSettingOverride,
  updateBackgroundSettingOverride,
} from '@/domain/backgrounds/settingOverrides';
import { createDefaultDisplayPreferences, hasCustomDisplayPreferences } from '@/domain/displayPreferences/defaults';
import { createDefaultThemeSettings } from '@/domain/themes/settings';
import {
  clearThemeColorOverrides,
  removeThemeColorOverride,
  updateThemeBodyFont,
  updateThemeColorOverride,
  updateThemeDisplayFont,
  updateThemePreset,
} from '@/domain/themes/updates';
import type {
  BackgroundAnimation,
  BackgroundAnimationSettings,
  BackgroundId,
  BackgroundPerformanceMode,
  BackgroundPerformanceSettings,
  BackgroundPreference,
  BackgroundSettingKey,
  BackgroundSettingOverridesMap,
  BackgroundSettingValue,
} from '@/types/background';
import { DEFAULT_THEME_PREFERENCE, type DisplayPreferencesState, type ThemePreference } from '@/types/display';
import type {
  ThemeBodyFontId,
  ThemeColorToken,
  ThemeDisplayFontId,
  ThemeMode,
  ThemePresetId,
  ThemePresetPreference,
  ThemeSettings,
} from '@/types/theme';
import { createCoalescedWriter } from '@/utils/coalescedWriter';
import { createDisplayPreferencesStorage } from '@/utils/displayPreferencesStorage';
import { applyThemeToDocument } from '@/utils/themeRuntime';

// Renderer updates stay immediate; only rapid slider-driven storage writes are coalesced.
const BACKGROUND_SETTINGS_PERSIST_DELAY = 100;

function createClientRuntime() {
  const storage = createDisplayPreferencesStorage();
  return {
    initialized: false,
    colorSchemeQuery: null as MediaQueryList | null,
    storage,
    writer: createCoalescedWriter(
      (preferences: DisplayPreferencesState) => storage.writePreferences(preferences),
      BACKGROUND_SETTINGS_PERSIST_DELAY,
    ),
    dispose: null as (() => void) | null,
  };
}

// Browser handles belong to one Nuxt app. Server rendering never creates this runtime.
const clientRuntimes = new WeakMap<object, ReturnType<typeof createClientRuntime>>();
const clientDisposers = new Set<() => void>();
if (import.meta.hot) import.meta.hot.dispose(() => {
  for (const dispose of clientDisposers) dispose();
});

export function useDisplayPreferences() {
  const app = useNuxtApp();
  let runtime = import.meta.client ? clientRuntimes.get(app) : undefined;
  if (import.meta.client && !runtime) {
    runtime = createClientRuntime();
    clientRuntimes.set(app, runtime);
  }
  const activeRoutePath = useState('portfolio-active-route-path', () => '/');
  const themeRandomValue = useState('portfolio-theme-random-value', () => 0);
  const backgroundRandomValue = useState('portfolio-background-random-value', () => 0);
  const themePreference = useState<ThemePreference>('portfolio-theme-preference', () => DEFAULT_THEME_PREFERENCE);
  const resolvedThemeMode = useState<ThemeMode>('portfolio-resolved-theme-mode', () => 'dark');
  const resolvedThemePreset = useState<ThemePresetId>('portfolio-resolved-theme-preset', () => 'arctic');
  const themeSettings = useState<ThemeSettings>('portfolio-theme-settings', createDefaultThemeSettings);
  const backgroundPreference = useState<BackgroundPreference>('portfolio-background-preference', () => 'auto');
  const resolvedBackground = useState<BackgroundId | 'none'>('portfolio-resolved-background', () => 'wave');
  const backgroundAnimations = useState<BackgroundAnimationSettings>(
    'portfolio-background-animations',
    createDefaultBackgroundAnimationSettings,
  );
  const backgroundPerformance = useState<BackgroundPerformanceSettings>(
    'portfolio-background-performance',
    createDefaultBackgroundPerformanceSettings,
  );
  const backgroundSettingOverrides = useState<BackgroundSettingOverridesMap>(
    'portfolio-background-setting-overrides',
    createBackgroundSettingOverrides,
  );
  const hasDisplayPreferenceChanges = computed(() =>
    hasCustomDisplayPreferences(currentDisplayPreferences(), themePreference.value),
  );

  function currentDisplayPreferences(): DisplayPreferencesState {
    return {
      themeSettings: themeSettings.value,
      backgroundPreference: backgroundPreference.value,
      backgroundAnimations: backgroundAnimations.value,
      backgroundPerformance: backgroundPerformance.value,
      backgroundSettingOverrides: backgroundSettingOverrides.value,
    };
  }

  function persistDisplayPreferences(): void {
    if (!import.meta.client) return;

    runtime?.writer.cancel();
    runtime?.storage.writePreferences(currentDisplayPreferences());
  }

  function persistBackgroundSettings(): void {
    if (import.meta.client) runtime?.writer.schedule(currentDisplayPreferences());
  }

  function applyTheme(transition = false): void {
    if (!import.meta.client) return;

    const isDark =
      themePreference.value === 'dark' || (themePreference.value === 'system' && runtime?.colorSchemeQuery?.matches === true);
    const mode: ThemeMode = isDark ? 'dark' : 'light';
    const preset = resolveThemePreset(activeRoutePath.value, themeSettings.value.preset, themeRandomValue.value);

    resolvedThemeMode.value = mode;
    resolvedThemePreset.value = preset;
    applyThemeToDocument(themeSettings.value, mode, preset, transition);
  }

  function applyBackgroundPreference(): void {
    resolvedBackground.value = resolveBackground(activeRoutePath.value, backgroundPreference.value, backgroundRandomValue.value);
  }

  function createThemeRandomValue(): void {
    themeRandomValue.value = Math.random();
    if (import.meta.client) document.documentElement.dataset.themeRandomValue = String(themeRandomValue.value);
  }

  function applyBackgroundAnimationState(): void {
    if (!import.meta.client) return;

    const hasEnabledAnimation = Object.values(backgroundAnimations.value).some(Boolean);
    document.documentElement.dataset.backgroundMotion = hasEnabledAnimation ? 'playing' : 'paused';
  }

  function setThemePreference(preference: ThemePreference): void {
    themePreference.value = preference;
    applyTheme(true);
    if (import.meta.client) runtime?.storage.writeThemePreference(preference);
  }

  function setThemePreset(preset: ThemePresetPreference): void {
    themeSettings.value = updateThemePreset(themeSettings.value, preset);
    if (preset === 'random') createThemeRandomValue();
    applyTheme(true);
    persistDisplayPreferences();
  }

  function setThemeDisplayFont(display: ThemeDisplayFontId): void {
    themeSettings.value = updateThemeDisplayFont(themeSettings.value, display);
    applyTheme();
    persistDisplayPreferences();
  }

  function setThemeBodyFont(body: ThemeBodyFontId): void {
    themeSettings.value = updateThemeBodyFont(themeSettings.value, body);
    applyTheme();
    persistDisplayPreferences();
  }

  function setThemeColor(token: ThemeColorToken, color: string): void {
    const mode = resolvedThemeMode.value;
    const updated = updateThemeColorOverride(themeSettings.value, mode, token, color);
    if (updated === themeSettings.value) return;

    themeSettings.value = updated;
    applyTheme();
    persistDisplayPreferences();
  }

  function resetThemeColor(token: ThemeColorToken): void {
    const mode = resolvedThemeMode.value;
    themeSettings.value = removeThemeColorOverride(themeSettings.value, mode, token);
    applyTheme();
    persistDisplayPreferences();
  }

  function resetCurrentThemeColors(): void {
    const mode = resolvedThemeMode.value;
    const updated = clearThemeColorOverrides(themeSettings.value, mode);
    if (updated === themeSettings.value) return;

    themeSettings.value = updated;
    applyTheme();
    persistDisplayPreferences();
  }

  function setBackgroundPreference(preference: BackgroundPreference): void {
    backgroundPreference.value = preference;
    if (preference === 'random') backgroundRandomValue.value = Math.random();
    applyBackgroundPreference();
    persistDisplayPreferences();
  }

  function setBackgroundAnimationEnabled(animation: BackgroundAnimation, enabled: boolean): void {
    backgroundAnimations.value = createBackgroundAnimationSettings({
      ...backgroundAnimations.value,
      [animation]: enabled,
    });
    applyBackgroundAnimationState();
    persistDisplayPreferences();
  }

  function setBackgroundSetting<Id extends BackgroundId>(
    background: Id,
    setting: BackgroundSettingKey<Id>,
    value: BackgroundSettingValue,
  ): void {
    if (typeof value !== 'boolean' && !Number.isFinite(value)) return;

    backgroundSettingOverrides.value = updateBackgroundSettingOverride(
      backgroundSettingOverrides.value,
      background,
      setting,
      value,
    );
    persistBackgroundSettings();
  }

  function resetBackgroundSetting<Id extends BackgroundId>(background: Id, setting: BackgroundSettingKey<Id>): void {
    backgroundSettingOverrides.value = removeBackgroundSettingOverride(
      backgroundSettingOverrides.value,
      background,
      setting,
    );
    persistDisplayPreferences();
  }

  function resetBackgroundSettings(background: BackgroundId): void {
    if (Object.keys(backgroundSettingOverrides.value[background]).length === 0) return;

    backgroundSettingOverrides.value = { ...backgroundSettingOverrides.value, [background]: {} };
    persistDisplayPreferences();
  }

  function setBackgroundPerformanceMode(mode: BackgroundPerformanceMode): void {
    backgroundPerformance.value = { ...backgroundPerformance.value, mode };
    persistDisplayPreferences();
  }

  function setBackgroundPerformanceStatsEnabled(showStats: boolean): void {
    backgroundPerformance.value = { ...backgroundPerformance.value, showStats };
    persistDisplayPreferences();
  }

  function restoreDefaultSettings(): void {
    themePreference.value = DEFAULT_THEME_PREFERENCE;
    const defaults = createDefaultDisplayPreferences();
    themeSettings.value = defaults.themeSettings;
    backgroundPreference.value = defaults.backgroundPreference;
    backgroundAnimations.value = defaults.backgroundAnimations;
    backgroundPerformance.value = defaults.backgroundPerformance;
    backgroundSettingOverrides.value = defaults.backgroundSettingOverrides;

    applyTheme(true);
    applyBackgroundPreference();
    applyBackgroundAnimationState();
    if (import.meta.client) {
      runtime?.writer.cancel();
      runtime?.storage.clear();
    }
  }

  function syncSystemTheme(): void {
    if (themePreference.value === 'system') applyTheme(true);
  }

  function syncDisplayForRoute(path: string): void {
    activeRoutePath.value = path;
    if (backgroundPreference.value === 'random') backgroundRandomValue.value = Math.random();
    applyBackgroundPreference();
  }

  function syncThemeForRoute(): void {
    if (themeSettings.value.preset === 'random') createThemeRandomValue();
    if (themeSettings.value.preset === 'auto' || themeSettings.value.preset === 'random') applyTheme(true);
  }

  function initializePreferences(path = '/'): void {
    activeRoutePath.value = path;
    if (!import.meta.client || !runtime || runtime.initialized) return;

    runtime.colorSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const stored = runtime.storage.readPreferences();

    themePreference.value = runtime.storage.readThemePreference();
    themeSettings.value = stored.themeSettings;
    backgroundPreference.value = stored.backgroundPreference;
    backgroundAnimations.value = stored.backgroundAnimations;
    backgroundPerformance.value = stored.backgroundPerformance;
    backgroundSettingOverrides.value = stored.backgroundSettingOverrides;

    const initializedThemeRandomValue = Number(document.documentElement.dataset.themeRandomValue);
    themeRandomValue.value = Number.isFinite(initializedThemeRandomValue) ? initializedThemeRandomValue : Math.random();
    backgroundRandomValue.value = Math.random();

    applyTheme();
    applyBackgroundPreference();
    applyBackgroundAnimationState();
    runtime.colorSchemeQuery.addEventListener('change', syncSystemTheme);
    window.addEventListener('pagehide', runtime.writer.flush);
    const ownedRuntime = runtime;
    const dispose = () => {
      ownedRuntime.writer.flush();
      ownedRuntime.colorSchemeQuery?.removeEventListener('change', syncSystemTheme);
      window.removeEventListener('pagehide', ownedRuntime.writer.flush);
      ownedRuntime.colorSchemeQuery = null;
      ownedRuntime.initialized = false;
      ownedRuntime.dispose = null;
      clientDisposers.delete(dispose);
    };
    runtime.dispose = dispose;
    clientDisposers.add(dispose);
    runtime.initialized = true;
  }

  function disposePreferences(): void {
    runtime?.dispose?.();
  }

  return {
    themePreference,
    resolvedThemeMode,
    resolvedThemePreset,
    themeSettings,
    backgroundPreference,
    resolvedBackground,
    backgroundAnimations,
    backgroundPerformance,
    backgroundSettingOverrides,
    hasDisplayPreferenceChanges,
    setThemePreference,
    setThemePreset,
    setThemeDisplayFont,
    setThemeBodyFont,
    setThemeColor,
    resetThemeColor,
    resetCurrentThemeColors,
    setBackgroundPreference,
    setBackgroundAnimationEnabled,
    setBackgroundSetting,
    resetBackgroundSetting,
    resetBackgroundSettings,
    setBackgroundPerformanceMode,
    setBackgroundPerformanceStatsEnabled,
    restoreDefaultSettings,
    syncDisplayForRoute,
    syncThemeForRoute,
    initializePreferences,
    disposePreferences,
  };
}

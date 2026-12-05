import type {
  BackgroundId,
  BackgroundSettingKey,
  BackgroundSettingUpdate,
  BackgroundSettingOverridesMap,
} from '@/types/background';

export function createBackgroundSettingOverrides(): BackgroundSettingOverridesMap {
  return { wave: {}, particles: {}, triangles: {}, mesh: {} };
}

export function updateBackgroundSettingOverride(
  overrides: BackgroundSettingOverridesMap,
  ...[background, setting, value]: BackgroundSettingUpdate
): BackgroundSettingOverridesMap {
  return { ...overrides, [background]: { ...overrides[background], [setting]: value } };
}

export function removeBackgroundSettingOverride<Id extends BackgroundId>(
  overrides: BackgroundSettingOverridesMap,
  background: Id,
  setting: BackgroundSettingKey<Id>,
): BackgroundSettingOverridesMap {
  const backgroundOverrides = { ...overrides[background] } as Record<string, unknown>;
  delete backgroundOverrides[setting];

  return { ...overrides, [background]: backgroundOverrides } as BackgroundSettingOverridesMap;
}

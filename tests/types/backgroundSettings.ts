import {
  updateBackgroundSettingOverride,
  createBackgroundSettingOverrides,
} from '@/domain/backgrounds/settingOverrides';
import type { BackgroundId } from '@/types/background';

export function assertBackgroundSettingTypes(scene: BackgroundId): void {
  const overrides = createBackgroundSettingOverrides();
  updateBackgroundSettingOverride(overrides, 'particles', 'boundaryCollisions', true);
  updateBackgroundSettingOverride(overrides, 'wave', 'gridWidth', 10);
  // @ts-expect-error Boolean settings cannot receive numbers.
  updateBackgroundSettingOverride(overrides, 'particles', 'boundaryCollisions', 1);
  // @ts-expect-error Numeric settings cannot receive booleans.
  updateBackgroundSettingOverride(overrides, 'wave', 'gridWidth', true);
  // @ts-expect-error A setting must belong to its scene.
  updateBackgroundSettingOverride(overrides, 'mesh', 'particleCount', 10);
  // @ts-expect-error An unresolved scene cannot establish a key/value correlation.
  updateBackgroundSettingOverride(overrides, scene, 'boundaryCollisions', true);
}

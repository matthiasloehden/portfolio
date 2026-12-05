import { BACKGROUND_IDS, BACKGROUND_PERFORMANCE_MODES } from '@/types/background';

import { SUPPORTED_DISPLAY_PREFERENCES_VERSIONS } from './versioning';

export const DISPLAY_PREFERENCES_DOCUMENT_RULES = {
  versions: SUPPORTED_DISPLAY_PREFERENCES_VERSIONS,
  backgrounds: ['auto', ...BACKGROUND_IDS, 'none', 'random'],
  performanceModes: BACKGROUND_PERFORMANCE_MODES,
} as const;

interface DocumentRules {
  versions: readonly number[];
  backgrounds: readonly string[];
  performanceModes: readonly string[];
}

/**
 * Self-contained for serialization into the first-paint script. Avoid nested functions:
 * compiler name-preservation helpers could otherwise introduce an external dependency.
 */
export function acceptsDisplayPreferencesDocument(
  value: unknown,
  rules: DocumentRules,
): value is Record<string, unknown> & { version: number } {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const source = value as Record<string, unknown>;
  if (typeof source.version !== 'number' || !rules.versions.includes(source.version)) return false;
  const animationValue = source.backgroundAnimations;
  const performanceValue = source.backgroundPerformance;
  if (!animationValue || typeof animationValue !== 'object' || Array.isArray(animationValue)) return false;
  if (!performanceValue || typeof performanceValue !== 'object' || Array.isArray(performanceValue)) return false;
  const animations = animationValue as Record<string, unknown>;
  const performance = performanceValue as Record<string, unknown>;
  return (
    typeof source.backgroundPreference === 'string' &&
    rules.backgrounds.includes(source.backgroundPreference) &&
    typeof animations.idle === 'boolean' &&
    typeof animations.scroll === 'boolean' &&
    ((typeof animations.cursorMovement === 'boolean' && typeof animations.cursorClick === 'boolean') ||
      typeof animations.cursor === 'boolean') &&
    typeof performance.mode === 'string' &&
    rules.performanceModes.includes(performance.mode) &&
    typeof performance.showStats === 'boolean'
  );
}

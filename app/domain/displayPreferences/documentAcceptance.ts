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

/** Self-contained so the same predicate can run synchronously in the first-paint script. */
export function acceptsDisplayPreferencesDocument(
  value: unknown,
  rules: DocumentRules,
): value is Record<string, unknown> & { version: number } {
  const record = (candidate: unknown): candidate is Record<string, unknown> =>
    typeof candidate === 'object' && candidate !== null && !Array.isArray(candidate);
  if (!record(value) || typeof value.version !== 'number' || !rules.versions.includes(value.version)) return false;
  const animations = value.backgroundAnimations;
  const performance = value.backgroundPerformance;
  return typeof value.backgroundPreference === 'string' && rules.backgrounds.includes(value.backgroundPreference) &&
    record(animations) && typeof animations.idle === 'boolean' && typeof animations.scroll === 'boolean' &&
    ((typeof animations.cursorMovement === 'boolean' && typeof animations.cursorClick === 'boolean') ||
      typeof animations.cursor === 'boolean') &&
    record(performance) && typeof performance.mode === 'string' && rules.performanceModes.includes(performance.mode) &&
    typeof performance.showStats === 'boolean';
}

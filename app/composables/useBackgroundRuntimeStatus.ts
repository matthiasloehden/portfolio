import type { BackgroundPerformanceStats, BackgroundQualityId } from '@/types/background';

/** Quality is functional state; optional diagnostics must not control inherited settings. */
export function useBackgroundRuntimeStatus() {
  const performanceStats = useState<BackgroundPerformanceStats | null>(
    'portfolio-background-performance-stats',
    () => null,
  );

  const resolvedQualityPreset = useState<BackgroundQualityId | null>('portfolio-background-quality-preset', () => null);
  return { performanceStats, resolvedQualityPreset };
}

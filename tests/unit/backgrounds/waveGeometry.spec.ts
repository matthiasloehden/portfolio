import { describe, expect, it } from 'vitest';

import { createWaveGeometry } from '@/components/backgrounds/wave/geometry';
import { createRuntimeBackgroundSettings } from '@/config/backgrounds/settingsRegistry';

describe('wave geometry', () => {
  it.each([
    { gridWidth: 2, gridDepth: 2, gridSpacing: 4, vertexStep: 2 },
    { gridWidth: 2, gridDepth: 100, gridSpacing: 4, vertexStep: 0.08 },
    { gridWidth: 100, gridDepth: 2, gridSpacing: 4, vertexStep: 0.08 },
    { gridWidth: 100, gridDepth: 100, gridSpacing: 0.2, vertexStep: 0.08 },
  ])('has finite matching attributes at valid boundaries: %o', (overrides) => {
    const geometry = createWaveGeometry({ ...createRuntimeBackgroundSettings('wave', {}, 'low'), ...overrides });
    try {
      const positions = geometry.getAttribute('position');
      const strengths = geometry.getAttribute('aLineStrength');
      expect(positions.count).toBe(strengths.count);
      expect(positions.count % 2).toBe(0);
      expect(positions.array.every(Number.isFinite)).toBe(true);
      expect(strengths.array.every(Number.isFinite)).toBe(true);
      if (overrides.gridSpacing === 0.2) expect(positions.count).toBe(2_505_000);
    } finally {
      geometry.dispose();
    }
  });

  it('preserves ordinary segment order and major-line strengths', () => {
    const geometry = createWaveGeometry({
      ...createRuntimeBackgroundSettings('wave', {}, 'low'),
      gridWidth: 2,
      gridDepth: 2,
      gridSpacing: 1,
      vertexStep: 1,
    });
    try {
      const positions = geometry.getAttribute('position');
      const strengths = geometry.getAttribute('aLineStrength');
      expect(positions.count).toBe(24);
      expect(Array.from(positions.array.slice(0, 6))).toEqual([-1, 0, -1, 0, 0, -1]);
      expect(Array.from(positions.array.slice(36, 42))).toEqual([-1, 0, -1, -1, 0, 0]);
      expect(strengths.getX(0)).toBe(1);
      expect(strengths.getX(4)).toBeCloseTo(0.42);
    } finally {
      geometry.dispose();
    }
  });
});

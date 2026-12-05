import * as THREE from 'three';
import { expect, it, vi } from 'vitest';

import { WaveRenderer } from '@/components/backgrounds/wave/WaveRenderer';
import { createRuntimeBackgroundSettings } from '@/config/backgrounds/settingsRegistry';

const draws = vi.hoisted(() => ({ phases: [] as number[] }));
vi.mock('@/components/backgrounds/shared/ThreeBackgroundRenderer', () => ({
  ThreeBackgroundRenderer: {
    create: () => ({
      instance: {
        render: (scene: THREE.Scene) => {
          const grid = scene.children[0];
          if (grid instanceof THREE.LineSegments && grid.material instanceof THREE.ShaderMaterial) {
            draws.phases.push(Number(grid.material.uniforms.uTime?.value));
          }
        },
      },
      setAnimationLoop: vi.fn(),
      dispose: vi.fn(),
    }),
  },
}));

it('keeps the Wave idle phase fixed during static frames and pauses', () => {
  const settings = createRuntimeBackgroundSettings('wave', {}, 'low');
  const renderer = WaveRenderer.create({} as HTMLCanvasElement, 2, settings, 'dark');
  try {
    renderer.setMotion(true, true);
    renderer.render(1000, [], settings, true);
    renderer.render(1016, [], settings, true);
    renderer.render(5000, [], settings);
    renderer.setAnimationLoop(null);
    renderer.render(10000, [], settings, true);
    renderer.render(10016, [], settings, true);
    expect(draws.phases).toEqual([0, 0.016, 0.016, 0.016, 0.032]);
  } finally {
    renderer.dispose(false);
  }
});

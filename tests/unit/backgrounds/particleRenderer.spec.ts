import { afterEach, describe, expect, it, vi } from 'vitest';

import { ParticleRenderer } from '@/components/backgrounds/particles/ParticleRenderer';
import { createRuntimeBackgroundSettings } from '@/config/backgrounds/settingsRegistry';

const resources = vi.hoisted(() => ({
  fail: false,
  disposeSimulation: vi.fn(),
  disposeRenderer: vi.fn(),
}));

vi.mock('@/components/backgrounds/shared/ThreeBackgroundRenderer', () => ({
  ThreeBackgroundRenderer: {
    create: () => ({
      instance: {},
      resize: vi.fn(),
      setAnimationLoop: vi.fn(),
      dispose: resources.disposeRenderer,
    }),
  },
}));

vi.mock('@/components/backgrounds/particles/ParticleSimulation', () => ({
  ParticleSimulation: class {
    constructor() {
      if (resources.fail) throw new Error('injected allocation failure');
    }
    resize() {}
    dispose() {
      resources.disposeSimulation();
    }
  },
}));

describe('particle renderer failure ownership', () => {
  afterEach(() => {
    resources.fail = false;
    vi.unstubAllGlobals();
  });

  it('detaches the disposed simulation before a failed replacement', () => {
    vi.stubGlobal('window', { innerWidth: 100, innerHeight: 100, devicePixelRatio: 1 });
    const settings = createRuntimeBackgroundSettings('particles', {}, 'low');
    const renderer = ParticleRenderer.create(
      { clientWidth: 100, clientHeight: 100 } as HTMLCanvasElement,
      { id: 'low', slowFrameThresholdMs: 30 },
      'dark',
      settings,
    );
    resources.fail = true;
    expect(() => renderer.setSettings({ ...settings, particleCount: settings.particleCount + 1 })).toThrow(
      'injected allocation failure',
    );
    renderer.dispose(false);
    expect(resources.disposeSimulation).toHaveBeenCalledTimes(1);
    expect(resources.disposeRenderer).toHaveBeenCalledTimes(1);
  });

  it('releases the acquired renderer when initial simulation creation fails', () => {
    vi.stubGlobal('window', { innerWidth: 100, innerHeight: 100, devicePixelRatio: 1 });
    resources.fail = true;
    expect(() =>
      ParticleRenderer.create(
        { clientWidth: 100, clientHeight: 100 } as HTMLCanvasElement,
        { id: 'low', slowFrameThresholdMs: 30 },
        'dark',
        createRuntimeBackgroundSettings('particles', {}, 'low'),
      ),
    ).toThrow('injected allocation failure');
    expect(resources.disposeRenderer).toHaveBeenCalledTimes(1);
    expect(resources.disposeSimulation).not.toHaveBeenCalled();
  });
});

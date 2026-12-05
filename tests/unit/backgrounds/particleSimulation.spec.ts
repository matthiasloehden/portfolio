import * as THREE from 'three';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { ParticleSimulation } from '@/components/backgrounds/particles/ParticleSimulation';
import { createRuntimeBackgroundSettings } from '@/config/backgrounds/settingsRegistry';

const acquired = vi.hoisted(() => ({
  failSecondTexture: false,
  textures: [] as { image: { data: Float32Array }; dispose: ReturnType<typeof vi.fn> }[],
  disposeCompute: vi.fn(),
}));

vi.mock('three/addons/misc/GPUComputationRenderer.js', () => ({
  GPUComputationRenderer: class {
    private textures: { dispose: () => void }[] = [];
    setDataType() {}
    createTexture() {
      if (acquired.failSecondTexture && acquired.textures.length === 1) throw new Error('texture failure');
      const texture = { image: { data: new Float32Array(16) }, dispose: vi.fn() };
      acquired.textures.push(texture);
      return texture;
    }
    addVariable(_name: string, _shader: string, texture: { dispose: () => void }) {
      this.textures.push(texture);
      return { material: { uniforms: {} } };
    }
    setVariableDependencies() {}
    init() {
      return 'injected initialization failure';
    }
    dispose() {
      acquired.disposeCompute();
      for (const texture of this.textures) texture.dispose();
    }
  },
}));

describe('partial particle simulation initialization', () => {
  afterEach(() => {
    acquired.failSecondTexture = false;
    acquired.textures.length = 0;
  });

  it('lets the compute renderer release its registered seed textures exactly once', () => {
    expect(
      () =>
        new ParticleSimulation(
          {} as THREE.WebGLRenderer,
          new THREE.Scene(),
          createRuntimeBackgroundSettings('particles', {}, 'low'),
          1,
          '#ffffff',
        ),
    ).toThrow('injected initialization failure');
    expect(acquired.disposeCompute).toHaveBeenCalledOnce();
    for (const texture of acquired.textures) expect(texture.dispose).toHaveBeenCalledOnce();
  });

  it('releases a seed texture that could not be transferred to a compute variable', () => {
    acquired.failSecondTexture = true;
    expect(
      () =>
        new ParticleSimulation(
          {} as THREE.WebGLRenderer,
          new THREE.Scene(),
          createRuntimeBackgroundSettings('particles', {}, 'low'),
          1,
          '#ffffff',
        ),
    ).toThrow('texture failure');
    expect(acquired.textures).toHaveLength(1);
    expect(acquired.textures[0]?.dispose).toHaveBeenCalledOnce();
    expect(acquired.disposeCompute).toHaveBeenCalledOnce();
  });
});

import { describe, expect, it, vi } from 'vitest';

import { WebGLContextLifecycle } from '@/components/backgrounds/shared/WebGLContextLifecycle';

describe('WebGL context lifecycle', () => {
  it('records loss before notification, supports restoration and removes listeners', () => {
    const canvas = new EventTarget();
    const lost = vi.fn(() => expect(lifecycle.lost).toBe(true));
    const restored = vi.fn(() => expect(lifecycle.lost).toBe(false));
    const lifecycle = new WebGLContextLifecycle(canvas as HTMLCanvasElement, { onLost: lost, onRestored: restored });
    const event = new Event('webglcontextlost', { cancelable: true });
    canvas.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    canvas.dispatchEvent(new Event('webglcontextrestored'));
    expect(restored).toHaveBeenCalledOnce();
    lifecycle.dispose();
    canvas.dispatchEvent(new Event('webglcontextlost'));
    expect(lost).toHaveBeenCalledOnce();
  });
});

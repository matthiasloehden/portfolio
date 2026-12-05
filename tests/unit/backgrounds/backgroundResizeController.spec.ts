import { afterEach, describe, expect, it, vi } from 'vitest';

import { BackgroundResizeController } from '@/components/backgrounds/shared/BackgroundResizeController';

describe('background resize ownership', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('coalesces independent signals, re-arms DPR detection and cancels pending work', () => {
    const callbacks = new Map<number, FrameRequestCallback>();
    const queries: EventTarget[] = [];
    let observeResize: ResizeObserverCallback = () => {};
    let nextId = 0;
    const disconnect = vi.fn();
    const browser = Object.assign(new EventTarget(), {
      devicePixelRatio: 1,
      requestAnimationFrame: (callback: FrameRequestCallback) => {
        callbacks.set(++nextId, callback);
        return nextId;
      },
      cancelAnimationFrame: (id: number) => callbacks.delete(id),
      matchMedia: () => {
        const query = new EventTarget();
        queries.push(query);
        return query;
      },
    });
    vi.stubGlobal('window', browser);
    vi.stubGlobal('Element', class {});
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: ResizeObserverCallback) {
          observeResize = callback;
        }
        observe() {}
        disconnect = disconnect;
      },
    );
    const resized = vi.fn();
    const controller = new BackgroundResizeController(resized, []);
    browser.dispatchEvent(new Event('resize'));
    browser.dispatchEvent(new Event('orientationchange'));
    observeResize([], {} as ResizeObserver);
    expect(callbacks.size).toBe(1);
    const pending = [...callbacks.values()];
    callbacks.clear();
    for (const callback of pending) callback(10);
    expect(resized).toHaveBeenCalledOnce();
    browser.devicePixelRatio = 2;
    queries[0]?.dispatchEvent(new Event('change'));
    expect(queries).toHaveLength(2);
    expect(callbacks.size).toBe(1);
    controller.dispose();
    expect(callbacks.size).toBe(0);
    expect(disconnect).toHaveBeenCalledOnce();
    browser.dispatchEvent(new Event('resize'));
    expect(callbacks.size).toBe(0);
  });
});

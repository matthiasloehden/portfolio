import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { InteractionManager } from '@/components/backgrounds/particles/InteractionManager';
import { createDefaultBackgroundAnimationSettings } from '@/domain/backgrounds/preferences';

describe('particle input ownership', () => {
  let browser: EventTarget & { scrollY: number; innerWidth: number; innerHeight: number };
  let manager: InteractionManager;
  let activity: ReturnType<typeof vi.fn>;

  function pointer(type: string, values: Partial<PointerEvent> = {}): void {
    browser.dispatchEvent(Object.assign(new Event(type), {
      pointerType: 'mouse', pointerId: 1, isPrimary: true, clientX: 100, clientY: 100, buttons: 1, ...values,
    }));
  }

  beforeEach(() => {
    browser = Object.assign(new EventTarget(), { scrollY: 0, innerWidth: 1000, innerHeight: 1000 });
    vi.stubGlobal('window', browser);
    activity = vi.fn();
    manager = new InteractionManager(createDefaultBackgroundAnimationSettings(), activity);
  });

  afterEach(() => { manager.dispose(); vi.unstubAllGlobals(); });

  it('ignores all input until activated and clears contributions on deactivation', () => {
    pointer('pointerdown');
    browser.scrollY = 500;
    browser.dispatchEvent(new Event('scroll'));
    expect(activity).not.toHaveBeenCalled();
    expect(manager.state.interactionMomentum).toBe(0);
    manager.setActive(true);
    pointer('pointerdown');
    expect(manager.state.clickInfluence).toBe(1);
    manager.setActive(false);
    expect(manager.state.clickInfluence).toBe(0);
    expect(manager.state.interactionMomentum).toBe(0);
  });

  it('rebases scroll and pointer samples when reactivated', () => {
    manager.setActive(true);
    pointer('pointermove');
    manager.setActive(false);
    browser.scrollY = 900;
    manager.setActive(true);
    browser.dispatchEvent(new Event('scroll'));
    pointer('pointermove', { clientX: 900 });
    expect(manager.state.pointerSpeed).toBe(0);
    expect(manager.update(performance.now(), 0.016).scrollVelocity).toBe(0);
  });

  it('rebases scroll when its channel is enabled without clearing click momentum', () => {
    manager.setActive(true);
    manager.setAnimations({ ...createDefaultBackgroundAnimationSettings(), scroll: false });
    browser.scrollY = 900;
    pointer('pointerdown');
    manager.setAnimations({ ...createDefaultBackgroundAnimationSettings(), cursorMovement: false });
    browser.dispatchEvent(new Event('scroll'));
    expect(manager.state.clickInfluence).toBe(1);
    expect(manager.state.interactionMomentum).toBe(0.8);
    expect(manager.update(performance.now(), 0).scrollVelocity).toBe(0);
  });

  it('removes its global listeners on disposal', () => {
    manager.setActive(true);
    manager.dispose();
    pointer('pointerdown');
    expect(activity).not.toHaveBeenCalled();
  });
});

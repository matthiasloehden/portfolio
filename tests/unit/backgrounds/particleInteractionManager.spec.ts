import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { InteractionManager } from '@/components/backgrounds/particles/InteractionManager';
import { createDefaultBackgroundAnimationSettings } from '@/domain/backgrounds/preferences';

describe('particle input ownership', () => {
  let browser: EventTarget & { scrollY: number; innerWidth: number; innerHeight: number };
  let manager: InteractionManager;
  let activity: ReturnType<typeof vi.fn<() => void>>;

  function pointer(type: string, values: Partial<PointerEvent> = {}): void {
    browser.dispatchEvent(
      Object.assign(new Event(type), {
        pointerType: 'mouse',
        pointerId: 1,
        isPrimary: true,
        clientX: 100,
        clientY: 100,
        buttons: 1,
        ...values,
      }),
    );
  }

  beforeEach(() => {
    browser = Object.assign(new EventTarget(), { scrollY: 0, innerWidth: 1000, innerHeight: 1000 });
    vi.stubGlobal('window', browser);
    activity = vi.fn<() => void>();
    manager = new InteractionManager(createDefaultBackgroundAnimationSettings(), activity);
  });

  afterEach(() => {
    manager.dispose();
    vi.unstubAllGlobals();
  });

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

  it('invalidates movement samples when viewport coordinates change', () => {
    manager.setActive(true);
    pointer('pointermove');
    pointer('pointermove', { clientX: 200 });
    expect(manager.state.pointerSpeed).toBeGreaterThan(0);

    browser.innerWidth = 2000;
    browser.innerHeight = 500;
    manager.resize();
    pointer('pointermove', { clientX: 200 });
    expect(manager.state.pointerSpeed).toBe(0);
    pointer('pointermove', { clientX: 300 });
    expect(manager.state.pointerSpeed).toBeGreaterThan(0);
  });

  it('retains the movement baseline when viewport coordinates are unchanged', () => {
    manager.setActive(true);
    pointer('pointermove');
    manager.resize();
    pointer('pointermove', { clientX: 200 });
    expect(manager.state.pointerSpeed).toBeGreaterThan(0);
  });

  it('starts a new movement baseline after click-only input', () => {
    manager.setActive(true);
    manager.setAnimations({ ...createDefaultBackgroundAnimationSettings(), cursorMovement: false });
    pointer('pointerdown');
    manager.setAnimations(createDefaultBackgroundAnimationSettings());
    pointer('pointermove', { clientX: 900 });
    expect(manager.state.pointerSpeed).toBe(0);
    expect(manager.state.clickInfluence).toBe(1);
    pointer('pointermove', { clientX: 800 });
    expect(manager.state.pointerSpeed).toBeGreaterThan(0);
  });

  it('does not use a touch tap as a subsequent mouse movement sample', () => {
    manager.setActive(true);
    pointer('pointermove');
    pointer('pointerdown', { pointerType: 'touch', clientX: 900 });
    pointer('pointerup', { pointerType: 'touch', clientX: 900, buttons: 0 });
    pointer('pointermove', { clientX: 800 });
    expect(manager.state.pointerSpeed).toBe(0);
    expect(manager.state.clickInfluence).toBe(1);
  });

  it('removes its global listeners on disposal', () => {
    manager.setActive(true);
    manager.dispose();
    pointer('pointerdown');
    expect(activity).not.toHaveBeenCalled();
  });
  it('creates touch attraction only after a valid release', () => {
    manager.setActive(true);
    pointer('pointerdown', { pointerType: 'touch' });
    expect(manager.state.clickInfluence).toBe(0);
    expect(manager.state.pointerInfluence).toBe(0);
    pointer('pointerup', { pointerType: 'touch', buttons: 0 });
    expect(manager.state.clickInfluence).toBe(1);
  });

  it.each(['movement', 'scroll', 'cancel', 'multitouch', 'blur', 'deactivation'])(
    'rejects a touch tap after %s',
    (reason) => {
      manager.setActive(true);
      pointer('pointerdown', { pointerType: 'touch' });
      if (reason === 'movement') pointer('pointermove', { pointerType: 'touch', clientX: 120 });
      if (reason === 'scroll') browser.dispatchEvent(new Event('scroll'));
      if (reason === 'cancel') pointer('pointercancel', { pointerType: 'touch' });
      if (reason === 'multitouch') pointer('pointerdown', { pointerType: 'touch', pointerId: 2, isPrimary: false });
      if (reason === 'blur') browser.dispatchEvent(new Event('blur'));
      if (reason === 'deactivation') {
        manager.setActive(false);
        manager.setActive(true);
      }
      pointer('pointerup', { pointerType: 'touch', buttons: 0 });
      expect(manager.state.clickInfluence).toBe(0);
    },
  );

  it('rejects scrolling even when its effect channel is disabled', () => {
    manager.setActive(true);
    manager.setAnimations({ ...createDefaultBackgroundAnimationSettings(), scroll: false });
    pointer('pointerdown', { pointerType: 'touch' });
    browser.dispatchEvent(new Event('scroll'));
    pointer('pointerup', { pointerType: 'touch' });
    expect(manager.state.clickInfluence).toBe(0);
  });
});

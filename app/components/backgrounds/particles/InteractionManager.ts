/**
 * Collects and decays pointer and scroll input for the particle simulation.
 * Individual interaction channels can be disabled without removing listeners,
 * keeping runtime preference changes cheap and deterministic.
 */

import type { BackgroundAnimationSettings } from '@/types/background';

import { PARTICLE_CONFIG } from './config';

export interface InteractionState {
  pointerX: number;
  pointerY: number;
  pointerVelocityX: number;
  pointerVelocityY: number;
  pointerSpeed: number;
  pointerInfluence: number;
  clickInfluence: number;
  pointerType: string;
  scrollVelocity: number;
  interactionMomentum: number;
  touchActive: boolean;
}

export class InteractionManager {
  readonly state: InteractionState = {
    pointerX: 0,
    pointerY: 0,
    pointerVelocityX: 0,
    pointerVelocityY: 0,
    pointerSpeed: 0,
    pointerInfluence: 0,
    clickInfluence: 0,
    pointerType: 'none',
    scrollVelocity: 0,
    interactionMomentum: 0,
    touchActive: false,
  };

  private touchTap: { pointerId: number; x: number; y: number } | null = null;
  private active = false;
  private pointerMomentum = 0;
  private clickMomentum = 0;
  private scrollMomentum = 0;
  private width = 1;
  private height = 1;
  private aspect = 1;
  private lastPointerX = 0;
  private lastPointerY = 0;
  private lastPointerTime = 0;
  private hasPointerSample = false;
  private lastScrollY = 0;
  private lastScrollTime = 0;
  private scrollTarget = 0;
  private lastMovementTime = 0;

  constructor(
    private animations: BackgroundAnimationSettings,
    private readonly onActivity: () => void,
  ) {
    this.resize();
    this.lastScrollY = window.scrollY;
    this.lastScrollTime = performance.now();

    window.addEventListener('pointerdown', this.onPointerDown, { passive: true });
    window.addEventListener('pointermove', this.onPointerMove, { passive: true });
    window.addEventListener('pointerup', this.onPointerEnd, { passive: true });
    window.addEventListener('pointercancel', this.onPointerCancel, { passive: true });
    window.addEventListener('pointerout', this.onPointerOut, { passive: true });
    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('blur', this.onBlur);
  }

  resize(): void {
    const width = Math.max(window.innerWidth, 1);
    const height = Math.max(window.innerHeight, 1);
    if (width !== this.width || height !== this.height) this.resetPointerSample();
    this.width = width;
    this.height = height;
    this.aspect = this.width / this.height;
  }

  update(now: number, delta: number): InteractionState {
    const pointerDecay = Math.exp(-delta / PARTICLE_CONFIG.pointerDecayTimeSeconds);
    const velocityDecay = Math.exp(-delta / 0.36);
    const scrollDecay = Math.exp(-delta / 0.42);
    const momentumDecay = Math.exp(-delta / PARTICLE_CONFIG.interactionMomentumDecayTimeSeconds);
    const clickDecayFactor = Math.exp(-delta / PARTICLE_CONFIG.clickDecayTimeSeconds);

    this.state.pointerVelocityX *= velocityDecay;
    this.state.pointerVelocityY *= velocityDecay;
    this.state.pointerSpeed = Math.hypot(this.state.pointerVelocityX, this.state.pointerVelocityY);

    if (now - this.lastMovementTime > 70) this.state.pointerInfluence *= pointerDecay;

    this.scrollTarget *= scrollDecay;
    this.state.scrollVelocity += (this.scrollTarget - this.state.scrollVelocity) * Math.min(1, delta * 12);
    this.pointerMomentum *= momentumDecay;
    this.clickMomentum *= momentumDecay;
    this.scrollMomentum *= momentumDecay;
    this.syncMomentum();
    this.state.clickInfluence *= clickDecayFactor;

    return this.state;
  }

  setAnimations(animations: BackgroundAnimationSettings): void {
    const scrollChanged = this.animations.scroll !== animations.scroll;
    const movementChanged = this.animations.cursorMovement !== animations.cursorMovement;
    this.animations = animations;
    if (scrollChanged) this.rebaseScroll();
    if (movementChanged) this.resetPointerSample();

    if (!animations.cursorMovement) {
      this.state.pointerInfluence = 0;
      this.state.touchActive = false;
      this.pointerMomentum = 0;
    }

    if (!animations.cursorClick) {
      this.touchTap = null;
      this.state.clickInfluence = 0;
      this.clickMomentum = 0;
    }

    if (!animations.scroll) {
      this.scrollTarget = 0;
      this.state.scrollVelocity = 0;
      this.scrollMomentum = 0;
    }

    this.syncMomentum();
  }

  setActive(active: boolean): void {
    if (this.active === active) return;

    this.active = active;
    this.resetInteractions();
  }

  private rebaseScroll(): void {
    this.lastScrollY = window.scrollY;
    this.lastScrollTime = performance.now();
  }

  private resetPointerSample(): void {
    this.hasPointerSample = false;
    this.state.pointerVelocityX = 0;
    this.state.pointerVelocityY = 0;
    this.state.pointerSpeed = 0;
  }

  private syncMomentum(): void {
    // Each channel owns its contribution so disabling one cannot erase another.
    this.state.interactionMomentum = Math.max(this.pointerMomentum, this.clickMomentum, this.scrollMomentum);
  }

  private resetInteractions(): void {
    this.touchTap = null;
    this.resetPointerSample();
    this.state.pointerInfluence = 0;
    this.state.clickInfluence = 0;
    this.state.scrollVelocity = 0;
    this.state.touchActive = false;
    this.state.pointerType = 'none';
    this.pointerMomentum = 0;
    this.clickMomentum = 0;
    this.scrollMomentum = 0;
    this.scrollTarget = 0;
    this.syncMomentum();
    this.rebaseScroll();
  }

  hasActiveAnimation(): boolean {
    return (
      this.active &&
      (this.animations.idle ||
        this.state.pointerInfluence > 0.001 ||
        this.state.clickInfluence > 0.001 ||
        Math.abs(this.state.scrollVelocity) > 0.001 ||
        this.state.interactionMomentum > 0.001)
    );
  }

  dispose(): void {
    window.removeEventListener('pointerdown', this.onPointerDown);
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerEnd);
    window.removeEventListener('pointercancel', this.onPointerCancel);
    window.removeEventListener('pointerout', this.onPointerOut);
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('blur', this.onBlur);
  }

  private setPointer(event: PointerEvent, movementEnabled: boolean): void {
    const now = performance.now();
    const worldX = (event.clientX / this.width - 0.5) * 2 * this.aspect;
    const worldY = -(event.clientY / this.height - 0.5) * 2;

    if (movementEnabled && this.hasPointerSample) {
      const deltaSeconds = Math.max((now - this.lastPointerTime) / 1000, 1 / 240);
      const rawVelocityX = (worldX - this.lastPointerX) / deltaSeconds;
      const rawVelocityY = (worldY - this.lastPointerY) / deltaSeconds;
      const rawSpeed = Math.hypot(rawVelocityX, rawVelocityY);
      const scale = rawSpeed > PARTICLE_CONFIG.maxPointerSpeed ? PARTICLE_CONFIG.maxPointerSpeed / rawSpeed : 1;

      this.state.pointerVelocityX += (rawVelocityX * scale - this.state.pointerVelocityX) * 0.58;
      this.state.pointerVelocityY += (rawVelocityY * scale - this.state.pointerVelocityY) * 0.58;
      this.state.pointerSpeed = Math.hypot(this.state.pointerVelocityX, this.state.pointerVelocityY);
    }

    this.state.pointerX = worldX;
    this.state.pointerY = worldY;
    this.state.pointerType = event.pointerType || 'mouse';
    this.state.touchActive = event.pointerType === 'touch' && event.buttons !== 0;
    if (movementEnabled) {
      this.state.pointerInfluence = Math.max(
        this.state.pointerInfluence,
        Math.min(1, 0.16 + this.state.pointerSpeed / PARTICLE_CONFIG.maxPointerSpeed),
      );
      this.pointerMomentum = Math.max(
        this.pointerMomentum,
        Math.min(1, 0.2 + this.state.pointerSpeed / PARTICLE_CONFIG.maxPointerSpeed),
      );
    } else {
      this.state.pointerVelocityX = 0;
      this.state.pointerVelocityY = 0;
      this.state.pointerSpeed = 0;
    }

    this.syncMomentum();
    if (movementEnabled) {
      this.lastPointerX = worldX;
      this.lastPointerY = worldY;
      this.lastPointerTime = now;
    }
    this.lastMovementTime = now;
    this.hasPointerSample = movementEnabled;
  }

  private readonly onPointerDown = (event: PointerEvent): void => {
    if (!this.active || (!this.animations.cursorMovement && !this.animations.cursorClick)) return;

    if (event.pointerType === 'touch') {
      // Delay attraction until release so native page scrolling never starts a pull.
      this.touchTap =
        event.isPrimary && this.touchTap === null
          ? { pointerId: event.pointerId, x: event.clientX, y: event.clientY }
          : null;
      return;
    }

    this.setPointer(event, this.animations.cursorMovement);
    this.state.touchActive = event.pointerType === 'touch';

    if (this.animations.cursorMovement) {
      this.state.pointerInfluence = Math.max(this.state.pointerInfluence, 0.34);
    }

    if (this.animations.cursorClick) {
      this.state.clickInfluence = 1;
      this.clickMomentum = 0.8;
      this.syncMomentum();
    }

    this.onActivity();
  };

  private readonly onPointerMove = (event: PointerEvent): void => {
    if (!this.active) return;
    if (event.pointerType === 'touch') {
      const tap = this.touchTap;
      if (
        tap &&
        (event.pointerId !== tap.pointerId ||
          Math.hypot(event.clientX - tap.x, event.clientY - tap.y) > PARTICLE_CONFIG.touchTapThresholdCssPx)
      ) {
        this.touchTap = null;
      }
      return;
    }
    if (!this.animations.cursorMovement) return;

    this.setPointer(event, true);
    this.onActivity();
  };

  private readonly onPointerEnd = (event: PointerEvent): void => {
    if (!this.active || (!this.animations.cursorMovement && !this.animations.cursorClick)) return;

    if (event.pointerType === 'touch') {
      const tap = this.touchTap;
      this.touchTap = null;
      if (
        !tap ||
        event.pointerId !== tap.pointerId ||
        !this.animations.cursorClick ||
        Math.hypot(event.clientX - tap.x, event.clientY - tap.y) > PARTICLE_CONFIG.touchTapThresholdCssPx
      )
        return;
      this.setPointer(event, false);
      this.state.touchActive = false;
      this.state.clickInfluence = 1;
      this.clickMomentum = Math.max(this.clickMomentum, 0.8);
      this.syncMomentum();
    }
    this.lastMovementTime = performance.now();
    this.onActivity();
  };

  private readonly onPointerCancel = (): void => {
    if (!this.active) return;
    this.touchTap = null;
    this.state.touchActive = false;
    this.hasPointerSample = false;
  };

  private readonly onPointerOut = (event: PointerEvent): void => {
    if (!this.active || !this.animations.cursorMovement) return;

    if (event.relatedTarget === null && event.pointerType !== 'touch') this.lastMovementTime = performance.now();
  };

  private readonly onScroll = (): void => {
    if (!this.active) return;
    this.touchTap = null;
    if (!this.animations.scroll) return;

    const now = performance.now();
    // Ignore long idle gaps between scroll gestures. Otherwise the first wheel
    // tick after a pause is divided by the entire idle duration and disappears.
    const elapsed = Math.min(Math.max((now - this.lastScrollTime) / 1000, 1 / 120), 1 / 15);
    const currentY = window.scrollY;
    const viewportVelocity = (currentY - this.lastScrollY) / this.height / elapsed;

    this.scrollTarget = Math.max(
      -PARTICLE_CONFIG.maxScrollImpulse,
      Math.min(PARTICLE_CONFIG.maxScrollImpulse, viewportVelocity),
    );
    this.scrollMomentum = Math.max(this.scrollMomentum, Math.abs(this.scrollTarget) / PARTICLE_CONFIG.maxScrollImpulse);
    this.syncMomentum();
    this.lastScrollY = currentY;
    this.lastScrollTime = now;
    this.onActivity();
  };

  private readonly onBlur = (): void => {
    this.resetInteractions();
  };
}

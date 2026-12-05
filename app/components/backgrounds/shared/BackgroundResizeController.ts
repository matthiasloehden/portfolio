import { AnimationFrameScheduler } from './AnimationFrameScheduler';

/** Coalesces viewport, element and DPR signals without polling. Initial layout stays with the scene owner. */
export class BackgroundResizeController {
  private readonly observer: ResizeObserver;
  private readonly scheduler: AnimationFrameScheduler;
  private resolutionQuery: MediaQueryList | null = null;

  constructor(callback: () => void, targets: readonly (Element | null | undefined)[]) {
    this.scheduler = new AnimationFrameScheduler(callback);
    this.observer = new ResizeObserver(this.handleResize);
    for (const target of new Set(targets.filter((value): value is Element => value instanceof Element))) {
      this.observer.observe(target);
    }
    window.addEventListener('resize', this.handleResize, { passive: true });
    window.addEventListener('orientationchange', this.handleResize, { passive: true });
    this.watchResolution();
  }

  dispose(): void {
    this.scheduler.dispose();
    this.observer.disconnect();
    this.resolutionQuery?.removeEventListener('change', this.handleResolutionChange);
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('orientationchange', this.handleResize);
  }

  private watchResolution(): void {
    this.resolutionQuery?.removeEventListener('change', this.handleResolutionChange);
    this.resolutionQuery = window.matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`);
    this.resolutionQuery.addEventListener('change', this.handleResolutionChange);
  }

  private readonly handleResolutionChange = (): void => {
    // Re-arm against the new DPR; the old query only reports leaving its original resolution.
    this.watchResolution();
    this.handleResize();
  };

  private readonly handleResize = (): void => {
    this.scheduler.request();
  };
}

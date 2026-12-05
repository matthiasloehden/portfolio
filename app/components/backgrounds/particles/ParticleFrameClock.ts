import { PARTICLE_MAX_DELTA_SECONDS } from './config';

/** Input activity must not reset the elapsed-time baseline of a running loop. */
export class ParticleFrameClock {
  private running = false;
  private previousTimeMs: number | null = null;

  setRunning(running: boolean): boolean {
    if (this.running === running) return false;
    this.running = running;
    this.previousTimeMs = null;
    return true;
  }

  sample(nowMs: number): number {
    if (!this.running) return 0;
    const previous = this.previousTimeMs;
    this.previousTimeMs = nowMs;
    // The first frame establishes a baseline without inventing simulation time.
    return previous === null ? 0 : Math.min(Math.max(0, (nowMs - previous) / 1000), PARTICLE_MAX_DELTA_SECONDS);
  }
}

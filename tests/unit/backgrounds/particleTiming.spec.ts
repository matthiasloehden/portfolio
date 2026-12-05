import { describe, expect, it } from 'vitest';

import { ParticleFrameClock } from '@/components/backgrounds/particles/ParticleFrameClock';
import { PARTICLE_MAX_DELTA_SECONDS } from '@/components/backgrounds/particles/config';

describe('particle frame timing', () => {
  it('does not reset elapsed time on repeated activity', () => {
    const clock = new ParticleFrameClock();
    expect(clock.setRunning(true)).toBe(true);
    expect(clock.sample(0)).toBe(0);
    expect(clock.setRunning(true)).toBe(false);
    expect(clock.sample(10)).toBeCloseTo(0.01);
    expect(clock.sample(20)).toBeCloseTo(0.01);
  });

  it('caps simulation delta and rebases after a pause', () => {
    const clock = new ParticleFrameClock();
    clock.setRunning(true);
    clock.sample(0);
    expect(clock.sample(1000)).toBe(PARTICLE_MAX_DELTA_SECONDS);
    clock.setRunning(false);
    expect(clock.sample(2000)).toBe(0);
    clock.setRunning(true);
    expect(clock.sample(3000)).toBe(0);
  });

  it.each([60, 120])('integrates one second at %i Hz', (refreshRate) => {
    const clock = new ParticleFrameClock();
    clock.setRunning(true);
    clock.sample(0);
    let elapsed = 0;
    for (let frame = 1; frame <= refreshRate; frame += 1) elapsed += clock.sample((frame * 1000) / refreshRate);
    expect(elapsed).toBeCloseTo(1);
  });
});

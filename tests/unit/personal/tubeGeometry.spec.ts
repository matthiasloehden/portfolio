import { describe, expect, it } from 'vitest';

import { createConnectionPoints, createRoundedPath } from '@/components/personal/cooling/tubeGeometry';

const start = { x: 0, y: 0 };
const end = { x: 100, y: 80 };

describe('cooling tube geometry', () => {
  it('preserves direct and orthogonal routes in design coordinates', () => {
    expect(createConnectionPoints(start, end, { from: 'a', to: 'b' })).toEqual([start, end]);
    expect(createConnectionPoints(start, end, { from: 'a', to: 'b', axis: 'x' })).toEqual([
      start,
      { x: 50, y: 0 },
      { x: 50, y: 80 },
      end,
    ]);
    expect(createConnectionPoints(start, end, { from: 'a', to: 'b', axis: 'y', at: 20 })).toEqual([
      start,
      { x: 0, y: 20 },
      { x: 100, y: 20 },
      end,
    ]);
  });

  it('removes coincident bends and bounds the corner radius by adjacent segments', () => {
    expect(createConnectionPoints(start, end, { from: 'a', to: 'b', axis: 'x', at: 0 })).toEqual([
      start,
      { x: 0, y: 80 },
      end,
    ]);
    expect(createRoundedPath([start, { x: 2, y: 0 }, { x: 2, y: 2 }], 12)).toBe('M 0 0 L 1 0 Q 2 0 2 1 L 2 2');
    expect(createRoundedPath([])).toBe('');
    expect(createRoundedPath([start, start, end])).not.toMatch(/NaN|Infinity/);
  });
});

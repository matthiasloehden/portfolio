import type { TubeConnection } from './types';

export interface Point {
  x: number;
  y: number;
}

function removeDuplicatePoints(points: Point[]) {
  return points.filter((point, index) => {
    const previous = points[index - 1];

    if (!previous) {
      return true;
    }

    return Math.abs(point.x - previous.x) > 0.01 || Math.abs(point.y - previous.y) > 0.01;
  });
}

export function createConnectionPoints(start: Point, end: Point, connection: TubeConnection): Point[] {
  if (connection.axis === 'direct' || !connection.axis) {
    return [start, end];
  }

  if (connection.axis === 'x') {
    const x = connection.at ?? (start.x + end.x) / 2;

    return removeDuplicatePoints([start, { x, y: start.y }, { x, y: end.y }, end]);
  }

  const y = connection.at ?? (start.y + end.y) / 2;

  return removeDuplicatePoints([start, { x: start.x, y }, { x: end.x, y }, end]);
}

function distance(a: Point, b: Point) {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

function moveToward(from: Point, to: Point, amount: number): Point {
  const total = distance(from, to);

  if (!total) {
    return from;
  }

  const ratio = amount / total;

  return {
    x: from.x + (to.x - from.x) * ratio,
    y: from.y + (to.y - from.y) * ratio,
  };
}

export function createRoundedPath(points: Point[], radius = 12) {
  if (points.length < 2) {
    return '';
  }

  const first = points[0];

  if (!first) {
    return '';
  }

  let path = `M ${first.x} ${first.y}`;

  for (let index = 1; index < points.length - 1; index++) {
    const previous = points[index - 1];
    const current = points[index];
    const next = points[index + 1];

    if (!previous || !current || !next) {
      continue;
    }

    const cornerRadius = Math.min(radius, distance(previous, current) / 2, distance(current, next) / 2);

    const beforeCorner = moveToward(current, previous, cornerRadius);

    const afterCorner = moveToward(current, next, cornerRadius);

    path += ` L ${beforeCorner.x} ${beforeCorner.y}`;
    path += ` Q ${current.x} ${current.y}`;
    path += ` ${afterCorner.x} ${afterCorner.y}`;
  }

  const last = points[points.length - 1];

  if (!last) {
    return path;
  }

  path += ` L ${last.x} ${last.y}`;

  return path;
}


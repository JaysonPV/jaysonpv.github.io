export interface Point {
  readonly x: number;
  readonly y: number;
}

export function measurePolyline(points: readonly Point[]): number {
  let length = 0;
  for (let index = 1; index < points.length; index += 1) {
    length += distanceBetween(points[index - 1], points[index]);
  }
  return length;
}

// Position reached after travelling `distance` along the polyline, clamped to its two ends.
export function pointAlongPolyline(points: readonly Point[], distance: number): Point {
  const [start] = points;
  if (start === undefined) {
    throw new Error('pointAlongPolyline needs at least one point.');
  }

  let remaining = Math.max(distance, 0);
  for (let index = 1; index < points.length; index += 1) {
    const from = points[index - 1];
    const to = points[index];
    const segmentLength = distanceBetween(from, to);
    if (remaining <= segmentLength) {
      const ratio = segmentLength === 0 ? 0 : remaining / segmentLength;
      return { x: from.x + (to.x - from.x) * ratio, y: from.y + (to.y - from.y) * ratio };
    }
    remaining -= segmentLength;
  }
  return points[points.length - 1];
}

function distanceBetween(from: Point, to: Point): number {
  return Math.hypot(to.x - from.x, to.y - from.y);
}

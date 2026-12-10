import { test } from 'node:test';
import assert from 'node:assert/strict';
import { measurePolyline, pointAlongPolyline } from '../src/domain/polyline.ts';

const L_SHAPE = [
  { x: 0, y: 0 },
  { x: 0, y: 10 },
  { x: 20, y: 10 },
];

test('an L-shaped route measures the sum of its segments', () => {
  assert.equal(measurePolyline(L_SHAPE), 30);
});

test('a single point measures zero', () => {
  assert.equal(measurePolyline([{ x: 4, y: 4 }]), 0);
});

test('a distance inside the second segment lands on that segment', () => {
  assert.deepEqual(pointAlongPolyline(L_SHAPE, 15), { x: 5, y: 10 });
});

test('a distance exactly on a corner returns the corner', () => {
  assert.deepEqual(pointAlongPolyline(L_SHAPE, 10), { x: 0, y: 10 });
});

test('a negative distance clamps to the start', () => {
  assert.deepEqual(pointAlongPolyline(L_SHAPE, -5), { x: 0, y: 0 });
});

test('a distance past the end clamps to the last point', () => {
  assert.deepEqual(pointAlongPolyline(L_SHAPE, 999), { x: 20, y: 10 });
});

test('a zero-length segment is skipped without dividing by zero', () => {
  const route = [
    { x: 0, y: 0 },
    { x: 0, y: 0 },
    { x: 10, y: 0 },
  ];

  assert.deepEqual(pointAlongPolyline(route, 4), { x: 4, y: 0 });
});

test('an empty route fails loudly', () => {
  assert.throws(() => pointAlongPolyline([], 1), /at least one point/);
});

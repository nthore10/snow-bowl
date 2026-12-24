import test from 'node:test';
import assert from 'node:assert/strict';
import { points, left, winChance } from '../scoring.js';
import { SCORING, TEAMS } from '../config.js';
test('points use player and defense values', () => {
  assert.equal(points({ 3: 100 }, [[3, .04, 0]], false), 4);
  assert.equal(points({ 99: 3 }, [[99, 0, 1]], true), 3);
  assert.equal(points(undefined, SCORING, false), 0);
});
test('share of game left', () => {
  assert.equal(left({ state: 'pre' }), 1); assert.equal(left({ state: 'post' }), 0);
  assert.equal(left({ state: 'in', period: 3, clock: 0 }), .25); assert.equal(left({ state: 'in', period: 5, clock: 500 }), 0);
});
test('win chance', () => {
  const p = (pts, proj, l) => [{ pts, proj, left: l }];
  assert.equal(winChance(p(10, 9, 0), p(9.9, 9, 0)), 1); assert.equal(winChance(p(5, 9, 0), p(5, 9, 0)), .5);
  assert.ok(Math.abs(winChance(p(0, 10, 1), p(0, 10, 1)) - .5) < .001); assert.ok(winChance(p(20, 10, .5), p(0, 10, .5)) > .8);
});
test('lineups line up', () => assert.deepEqual(TEAMS[0].lineup.map(p => p[0]), TEAMS[1].lineup.map(p => p[0])));

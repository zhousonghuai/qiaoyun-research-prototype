import assert from 'node:assert/strict';
import test from 'node:test';
import { updateBktMastery } from '../../src/lib/bkt.mjs';

test('correct evidence raises mastery after the learning transition', () => {
  const next = updateBktMastery(0.15, true);
  assert.ok(next > 0.5 && next < 0.65);
});

test('incorrect evidence lowers mastery for an initially likely learner', () => {
  const next = updateBktMastery(0.82, false);
  assert.ok(next < 0.82);
});

test('repeated correct evidence converges toward mastery and stays bounded', () => {
  let mastery = 0.15;
  for (let index = 0; index < 8; index += 1) mastery = updateBktMastery(mastery, true);
  assert.ok(mastery > 0.98 && mastery < 1);
});

import assert from 'node:assert/strict';

import test from 'node:test';
import {planCurb, readSegments} from './app.mjs';
test('returns cumulative stations and unassigned frontage', () => {
  assert.deepEqual(planCurb(100, readSegments("Loading,40\nPickup,35")), {
    blocks: [{name:"Loading",feet:40,from:0,to:40}, {name:"Pickup",feet:35,from:40,to:75}],
    used:75,remaining:25,
  });
});
test('reports overages and rejects malformed or nonpositive lengths', () => {
  assert.equal(planCurb(25, readSegments("Loading,31")).remaining, -6);
  assert.throws(() => planCurb(25, readSegments("Loading,-4")));
  assert.throws(() => readSegments("Loading,"));
});

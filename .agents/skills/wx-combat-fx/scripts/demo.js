'use strict';
const assert = require('node:assert/strict');
function impact(cast, enemies, budget) {
  const { id, x, y, radius } = cast;
  const hits = enemies.filter(e => Math.hypot(e.x - x, e.y - y) <= radius + e.r);
  const marks = [{ id, x, y, kind: '落点' }];
  const count = Math.min(budget, Math.floor(radius / 4));
  for (let i = 0; i < count; i++) {
    const angle = Math.PI * 2 * i / count;
    marks.push({ id, kind: '冰片', size: 8,
      x: x + radius * Math.cos(angle), y: y + radius * Math.sin(angle) });
  }
  return { hits: hits.map(e => e.id), marks };
}
const cast = { id: 7, x: 83, y: 41, radius: 36 };
const targets = [0, 38, 39, 62].map((dx, id) => ({ id, x: 83 + dx, y: 41, r: 2 }));
const full = impact(cast, targets, 12);
const low = impact(cast, targets, 0);
assert.deepEqual(full.hits, [0, 1]);
assert.deepEqual(low.hits, full.hits);
assert.deepEqual(low.marks, [{ id: 7, x: 83, y: 41, kind: '落点' }]);
const larger = impact({ ...cast, radius: 72 }, targets, 12);
assert.equal(larger.hits.length, 4);
for (const mark of larger.marks.slice(1)) {
  assert.equal(mark.size, 8);
  assert.ok(Math.abs(Math.hypot(mark.x - cast.x, mark.y - cast.y) - 72) < 1e-6);
}
console.log('组合技命中目标', full.hits, '省电时保留落点', low.marks[0]);

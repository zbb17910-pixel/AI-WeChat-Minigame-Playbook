'use strict';
const assert = require('node:assert/strict');
const cell = 64;
const key = (x, y) => [x, y].join(',');
const actors = Array.from({ length: 1200 }, (_, i) => ({
  id: i, x: i * 173 % 2003 - 1000, y: i * 269 % 2011 - 1000, r: 8
}));
actors.push({ id: 1200, x: 130, y: 0, r: 102 });
const grid = new Map();
for (const a of actors) {
  const k = key(Math.floor(a.x / cell), Math.floor(a.y / cell));
  if (!grid.has(k)) grid.set(k, []);
  grid.get(k).push(a);
}
const largest = Math.max(...actors.map(a => a.r));
function query(cx, cy, radius) {
  const reach = radius + largest;
  const nearby = [];
  for (let x = Math.floor((cx - reach) / cell); x <= Math.floor((cx + reach) / cell); x++) {
    for (let y = Math.floor((cy - reach) / cell); y <= Math.floor((cy + reach) / cell); y++) {
      nearby.push(...(grid.get(key(x, y)) || []));
    }
  }
  const hits = list => list.filter(a => Math.hypot(a.x - cx, a.y - cy) <= radius + a.r)
    .map(a => a.id).sort((a, b) => a - b);
  assert.deepEqual(hits(nearby), hits(actors));
  return { candidates: nearby.length, hits: hits(nearby) };
}
for (let i = -500; i <= 500; i += 10) query(i, -i, 50);
const center = query(0, 0, 28);
assert.ok(center.hits.includes(1200));
assert.ok(center.candidates < actors.length);
console.log('102 次查询与全量扫描吻合，中心查询候选数', center.candidates, '/', actors.length);

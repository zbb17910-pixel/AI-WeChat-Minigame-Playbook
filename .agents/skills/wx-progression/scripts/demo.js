'use strict';
const assert = require('node:assert/strict');
const skills = ['连发', '远照', '轻行', '追光'];
const items = ['磁芯', '补给包'];
function pool(source, maxed, banned) {
  if (['宝箱', '商店', '抽奖机'].includes(source)) return items.slice();
  assert.ok(['升级', '重抽', '放逐后'].includes(source));
  const choices = skills.filter(s => !maxed.has(s) && !banned.has(s));
  return choices.length ? choices.slice(0, 3) : ['休整'];
}

function simulate(cost) {
  let level = 1, balance = 0;
  const checkpoints = [];
  for (let second = 1; second <= 540; second++) {
    balance += second <= 180 ? 2 : 4;
    while (balance >= cost(level)) {
      balance -= cost(level);
      level++;
    }
    if ([180, 240, 540].includes(second)) checkpoints.push(level);
  }
  return checkpoints;
}

for (const source of ['升级', '重抽', '放逐后']) {
  const choices = pool(source, new Set(), new Set(['连发']));
  assert.deepEqual(choices, ['远照', '轻行', '追光']);
  assert.deepEqual(pool(source, new Set(skills), new Set()), ['休整']);
}
for (const source of ['宝箱', '商店', '抽奖机']) {
  assert.deepEqual(pool(source, new Set(), new Set()), items);
}
const before = simulate(level => 8 + level * 2);
const after = simulate(level => 8 + level * 2 + Math.max(0, level - 3) ** 2);
assert.ok(after.every((level, i) => level < before[i]));
console.log('固定收入回放，第 3 / 4 / 9 分钟等级', { before, after });

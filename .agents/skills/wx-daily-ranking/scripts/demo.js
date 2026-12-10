'use strict';
const assert = require('node:assert/strict');
const tiers = [80, 60, 40, 20, 10];
function awards(rows, day) {
  const groups = new Map();
  for (const row of rows) {
    if (row.day !== day || !['竞速', '收集'].includes(row.mode)) continue;
    const key = JSON.stringify([row.mode, row.difficulty]);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(row);
  }
  const result = new Map();
  for (const group of groups.values()) {
    group.sort((a, b) => b.score - a.score || a.time - b.time || a.uid.localeCompare(b.uid, 'en'));
    const seen = new Set();
    for (const row of group) {
      if (seen.has(row.uid)) continue;
      const value = tiers[seen.size];
      seen.add(row.uid);
      const key = JSON.stringify([day, row.mode, row.uid]);
      result.set(key, Math.max(value, result.get(key) || 0));
      if (seen.size === tiers.length) break;
    }
  }
  return result;
}

// A single-threaded in-memory stand-in for a transactional creditOnce operation.
const ledger = new Map();
function creditOnce(key, amount) {
  if (!ledger.has(key)) ledger.set(key, amount);
}
const row = (uid, score, mode = '竞速', difficulty = '进阶', day = '周一', time = 1) =>
  ({ uid, score, mode, difficulty, day, time });
const entries = [
  row('a', 90), row('a', 95), row('b', 95, '竞速', '进阶', '周一', 2),
  row('c', 70), row('d', 60), row('e', 50), row('f', 40),
  row('b', 110, '竞速', '专家'), row('a', 89, '竞速', '专家'),
  row('a', 10, '收集'), row('x', 999, '收集', '专家', '周二')
];
const batch = awards(entries, '周一');
for (let retry = 0; retry < 2; retry++) {
  for (const [key, amount] of batch) creditOnce(key, amount);
}
assert.equal(ledger.size, 6);
const get = (uid, mode = '竞速') => ledger.get(JSON.stringify(['周一', mode, uid]));
assert.equal(get('a') + get('a', '收集'), 160);
assert.equal(get('b'), 80);
assert.equal(get('e'), 10);
assert.equal(get('f'), undefined);
assert.equal(get('x', '收集'), undefined);
console.log('模拟账本重放两次，共', ledger.size, '笔，玩家 a 两种模式合计', get('a') + get('a', '收集'));

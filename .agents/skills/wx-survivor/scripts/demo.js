'use strict';
const assert = require('node:assert/strict');
const { createRun, step, upgrade, pause } = require('../examples/lantern/game/core');
function replay(dodge) {
  const run = createRun(47);
  run.mode = 'playing';
  run.target = { x: 240, y: 330 };
  step(run, 1 / 60);
  assert.ok(run.hero.x > 180);
  pause(run);
  const frozen = JSON.stringify(run);
  for (let i = 0; i < 600; i++) step(run, 1 / 60);
  assert.equal(JSON.stringify(run), frozen);
  assert.equal(run.target, null);
  run.mode = 'playing';
  const levels = [];
  for (let i = 0; i < 2800 && run.mode === 'playing'; i++) {
    if (dodge && run.warning) {
      run.target = { x: run.warning.x < 180 ? 250 : 110, y: 330 };
    }
    step(run, 1 / 60);
    if (run.mode === 'choice') {
      levels.push(run.time.toFixed(2));
      upgrade(run, 0);
    }
  }
  assert.ok(levels.length > 0);
  assert.ok(['won', 'lost'].includes(run.mode));
  return { result: run.mode, kills: run.kills, levels };
}
const outcome = replay(true);
assert.deepEqual(replay(true), outcome);
assert.equal(replay(false).result, 'lost');
assert.equal(outcome.result, 'won');
console.log('原地停留失败，移动回放两次一致', outcome);

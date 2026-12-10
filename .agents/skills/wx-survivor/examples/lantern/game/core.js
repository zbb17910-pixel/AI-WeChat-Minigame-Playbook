'use strict';

// Coordinates are in a 360 x 600 playfield. Time is measured in seconds.
function createRun(seed = 47) {
  return {
    seed, mode: 'ready', time: 0, hp: 5, level: 1, xp: 0, next: 4, kills: 0,
    hero: { x: 180, y: 328 }, target: null, speed: 150, cooldown: 0.53,
    range: 124, spawnIn: 0, fireIn: 0, guard: 0, ghosts: [], flash: null,
    warning: null, nextWarning: 5
  };
}

function random(run) {
  run.seed = (Math.imul(1664525, run.seed) + 1013904223) >>> 0;
  return run.seed / 4294967296;
}

function spawn(run) {
  const side = Math.floor(random(run) * 4);
  const t = random(run);
  const x = side < 2 ? t * 360 : side === 2 ? -16 : 376;
  const y = side >= 2 ? t * 600 : side === 0 ? -16 : 616;
  run.ghosts.push({ x, y, speed: 35 + random(run) * 18 + run.time * 0.9 });
}

const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function move(point, goal, step) {
  const ratio = Math.min(1, step / Math.max(distance(point, goal), 0.001));
  point.x += (goal.x - point.x) * ratio;
  point.y += (goal.y - point.y) * ratio;
}

function upgrade(run, index) {
  if (run.mode !== 'choice' || ![0, 1, 2].includes(index)) return;
  if (index === 0) run.cooldown *= 0.82;
  if (index === 1) run.range += 32;
  if (index === 2) run.speed += 32;
  run.mode = 'playing';
}

function step(run, dt) {
  if (run.mode !== 'playing') return;
  run.time += dt;
  run.guard = Math.max(0, run.guard - dt);
  if (run.flash && (run.flash.life -= dt) <= 0) run.flash = null;
  if (run.time >= 45) {
    run.mode = 'won';
    run.target = null;
    return;
  }
  if (run.target) move(run.hero, run.target, run.speed * dt);
  run.spawnIn -= dt;
  if (run.spawnIn <= 0) {
    spawn(run);
    run.spawnIn += Math.max(0.19, 0.68 - run.time * 0.012);
  }
  let nearest = null;
  let best = run.range;
  for (const ghost of run.ghosts) {
    move(ghost, run.hero, ghost.speed * dt);
    const d = distance(ghost, run.hero);
    if (d <= best) {
      nearest = ghost;
      best = d;
    }
  }
  run.fireIn -= dt;
  if (nearest && run.fireIn <= 0) {
    run.flash = { x: nearest.x, y: nearest.y, life: 0.14 };
    run.ghosts.splice(run.ghosts.indexOf(nearest), 1);
    run.fireIn = run.cooldown;
    run.kills++;
    run.xp++;
  }
  if (!run.warning && run.time >= run.nextWarning) {
    run.warning = { ...run.hero, end: run.time + 1.4, radius: 54 };
    run.nextWarning += 5;
  }
  let inBlast = false;
  if (run.warning && run.time >= run.warning.end) {
    inBlast = distance(run.hero, run.warning) <= run.warning.radius;
    run.warning = null;
  }
  if (!run.guard && (inBlast || run.ghosts.some(g => distance(g, run.hero) < 18))) {
    run.hp--;
    run.guard = 1;
  }
  if (run.hp <= 0) run.mode = 'lost';
  else if (run.xp >= run.next) {
    run.xp -= run.next;
    run.next += 3;
    run.level++;
    run.mode = 'choice';
  }
  if (run.mode !== 'playing') run.target = null;
}

function pause(run) {
  run.target = null;
  if (run.mode === 'playing') run.mode = 'paused';
}

const rules = { createRun, step, upgrade, pause };
if (typeof module !== 'undefined') module.exports = rules;

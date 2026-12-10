'use strict';

function start(canvas, engine, schedule) {
  const ctx = canvas.getContext('2d');
  let run = engine.createRun();
  let scale = 1, left = 0, top = 0, pixelRatio = 1;
  let last = null, remainder = 0, finger = null, hidden = false;

  function resize(width, height, ratio, insetTop, insetBottom) {
    pixelRatio = Math.min(ratio || 1, 2);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    scale = Math.min(width / 360, (height - insetTop - insetBottom) / 600);
    left = (width - 360 * scale) / 2;
    top = (height - 600 * scale + insetTop - insetBottom) / 2;
    finger = run.target = null;
  }

  function input(type, id, clientX, clientY) {
    if (type === 'up') {
      if (id === finger) finger = run.target = null;
      return;
    }
    if (hidden || (type === 'move' && id !== finger)) return;
    const x = (clientX - left) / scale;
    const y = (clientY - top) / scale;
    if (type === 'down') {
      if (finger !== null || x < 0 || x > 360 || y < 0 || y > 600) return;
      if (run.mode === 'choice') {
        const index = Math.floor((y - 258) / 60);
        if (x >= 50 && x <= 310 && y - 258 - index * 60 < 48) engine.upgrade(run, index);
        return;
      }
      if (run.mode !== 'playing') {
        if (run.mode === 'won' || run.mode === 'lost') run = engine.createRun();
        run.mode = 'playing';
        last = null;
        return;
      }
      if (x >= 302 && y <= 58) {
        engine.pause(run);
        return;
      }
      finger = id;
    }
    if (run.mode === 'playing' && id === finger) {
      run.target = { x: Math.max(14, Math.min(x, 346)), y: Math.max(68, Math.min(y, 580)) };
    }
  }

  function rect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }
  function disc(x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  function label(text, y, size, color, x = 180) {
    ctx.textAlign = 'center';
    ctx.fillStyle = color;
    ctx.font = 'bold ' + size + 'px sans-serif';
    ctx.fillText(text, x, y);
  }
  function lantern(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    disc(0, 0, 24, '#ffad4425');
    rect(-3, -14, 6, 28, '#c45133');
    rect(-8, -10, 16, 19, '#ff9245');
    rect(-11, -7, 22, 13, '#ffb947');
    rect(-4, -9, 8, 17, '#fff2a9');
    rect(-6, -12, 12, 3, '#713e31');
    rect(-6, 8, 12, 3, '#713e31');
    rect(-1, 12, 2, 6, '#ffb947');
    ctx.restore();
  }
  function scenery() {
    rect(0, 0, 360, 600, '#173b4a');
    disc(277, 108, 44, '#efdfab');
    disc(261, 98, 37, '#173b4a');
    for (let i = 0; i < 40; i++) {
      rect((i * 79) % 360, (i * 47) % 167, 2, 2, '#d6e7cd');
    }
    for (let i = 0; i < 90; i++) {
      const x = i * 4;
      const ridge = 139 + 24 * Math.sin(i / 7) + 11 * Math.cos(i / 3);
      rect(x, ridge, 4, 220, '#245660');
      rect(x, 200 + 33 * Math.cos(i / 10), 4, 400, '#102d39');
      rect((i * 73) % 360, 234 + (i * 41) % 360, 4 + i % 13, 2, '#1c4350');
    }
    for (const x of [28, 332]) {
      rect(x - 3, 318, 6, 211, '#683d32');
      rect(x - 12, 318, 24, 4, '#a25a37');
      lantern(x, 345, 0.72);
    }
  }
  function draw() {
    ctx.save();
    rect(0, 0, canvas.width, canvas.height, '#0b1923');
    ctx.scale(pixelRatio, pixelRatio);
    ctx.translate(left, top);
    ctx.scale(scale, scale);
    ctx.beginPath();
    ctx.rect(0, 0, 360, 600);
    ctx.clip();
    scenery();
    const hero = run.hero;
    if (run.warning) {
      const { x, y, radius, end } = run.warning;
      const progress = Math.max(0, 1 - (end - run.time) / 1.4);
      disc(x, y, radius, '#ff624957');
      disc(x, y, radius * progress, '#ff644998');
      ctx.strokeStyle = '#ffc59b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.stroke();
      label('离开红圈', Math.max(78, y - 62), 14, '#ffe1bb', Math.max(36, Math.min(x, 324)));
    }
    for (const ghost of run.ghosts) {
      const x = ghost.x, y = ghost.y + Math.sin(run.time * 8 + ghost.x / 50) * 2;
      disc(x, y, 15, '#8af2cc18');
      disc(x, y, 9, '#87dfbe');
      rect(x - 9, y, 18, 7, '#87dfbe');
      for (const dx of [-9, -2, 5]) rect(x + dx, y + 7, 4, 3, '#87dfbe');
      for (const dx of [-5, 2]) rect(x + dx, y - 2, 3, 5, '#123b49');
    }
    if (run.flash) {
      ctx.strokeStyle = '#ffe39b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(hero.x, hero.y);
      ctx.lineTo(run.flash.x, run.flash.y);
      ctx.stroke();
      disc(run.flash.x, run.flash.y, 6, '#fff8c2');
    }
    if (run.guard) disc(hero.x, hero.y, 27, '#ff765968');
    lantern(hero.x, hero.y, 1);
    rect(12, 13, 336, 44, '#0b202b');
    for (let i = 0; i < 5; i++) rect(24 + i * 13, 26, 9, 11, i < run.hp ? '#ff9665' : '#3f5360');
    label('Lv.' + run.level, 38, 13, '#9fe2c8', 119);
    label(Math.ceil(45 - run.time) + ' 秒', 38, 16, '#fff2c9', 202);
    label('暂停', 38, 13, '#c4dacf', 321);
    rect(12, 53, 336 * run.xp / run.next, 4, '#8adcb6');
    if (run.mode === 'choice') {
      rect(32, 184, 296, 264, '#0b202bf5');
      label('灯火升级', 231, 25, '#ffdc89');
      ['连发  ·  间隔缩短 18%', '远照  ·  范围增加 32', '轻行  ·  移速增加 32'].forEach((t, i) => {
        rect(50, 258 + 60 * i, 260, 48, '#28525a');
        label(t, 288 + 60 * i, 16, '#f7edce');
      });
    } else if (run.mode !== 'playing') {
      const titles = { ready: '守 灯 夜 行', won: '天 亮 了', lost: '灯 火 熄 灭', paused: '已 暂 停' };
      rect(44, 196, 272, 212, '#0b202bf5');
      rect(44, 196, 272, 3, '#d59952');
      lantern(180, 212, 1.6);
      label(titles[run.mode], 280, 31, '#ffe4a4');
      label(run.mode === 'ready' ? '拖动灯笼，躲开红圈，守住 45 秒' : '本局驱散 ' + run.kills + ' 只游魂', 315, 13, '#b1d8cf');
      rect(99, 340, 162, 43, '#ffc36e');
      label(run.mode === 'ready' ? '出 发' : run.mode === 'paused' ? '继 续' : '再来一局', 368, 17, '#3c2924');
    }
    ctx.restore();
  }

  function frame(now) {
    if (!hidden) {
      if (last !== null) remainder += Math.max(0, Math.min((now - last) / 1000, 0.1));
      last = now;
      while (remainder >= 1 / 60) {
        engine.step(run, 1 / 60);
        remainder -= 1 / 60;
      }
      if (run.mode !== 'playing') finger = null;
      draw();
    }
    schedule(frame);
  }
  schedule(frame);
  function hide() {
    hidden = true;
    finger = null;
    engine.pause(run);
  }
  function show() {
    last = null;
    remainder = 0;
    hidden = false;
  }
  return { input, resize, hide, show };
}
if (typeof module !== 'undefined') module.exports = start;

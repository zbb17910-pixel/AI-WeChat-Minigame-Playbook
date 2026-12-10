'use strict';
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const root = path.join(__dirname, '.agents', 'skills');
const chapters = ['wx-survivor', 'wx-progression', 'wx-combat-fx',
  'wx-frame-budget', 'wx-daily-ranking', 'wx-game-release'];
for (const chapter of chapters) {
  const args = [path.join(root, chapter, 'scripts', 'demo.js')];
  if (chapter === 'wx-game-release') args.push(path.join(root, 'wx-survivor', 'examples', 'lantern'));
  console.log('\n' + chapter);
  execFileSync(process.execPath, args, { stdio: 'inherit' });
}
console.log('\n六项离线练习通过');

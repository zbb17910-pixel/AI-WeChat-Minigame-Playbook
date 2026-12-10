'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

// Classify recorded observations. This script has no network or publishing capability.
function assess(s) {
  if (!s.accountMatched || !s.candidate) return '核对账号和目标版本';
  if (s.online === s.candidate) return '目标版本已在线';
  if (s.gameFiling !== '通过') return '核对小游戏备案';
  if (s.appFiling !== '通过') return '核对小程序备案';
  if (s.approved !== s.candidate) return '核对目标版本审核';
  return '回到后台检查发布入口与授权';
}

function inspect(folder) {
  const base = fs.realpathSync(folder);
  function within(name) {
    const absolute = fs.realpathSync(path.resolve(base, name));
    const relative = path.relative(base, absolute);
    if (relative.split(path.sep)[0] === '..' || path.isAbsolute(relative)) {
      throw Error('路径超出所选工程');
    }
    return absolute;
  }
  function json(name) {
    return JSON.parse(fs.readFileSync(within(name), 'utf8').replace(/^\uFEFF/, ''));
  }
  const config = json('project.config.json');
  if (config.compileType !== 'game') throw Error('请检查是否导入了小游戏工程');
  const root = config.miniprogramRoot || '.';
  const game = json(path.join(root, 'game.json'));
  const packages = game.subpackages || game.subPackages || [];
  for (const sub of ['', ...packages.map(p => p.root)]) {
    const file = within(path.join(root, sub, 'game.js'));
    if (!fs.statSync(file).isFile()) throw Error('入口应为文件');
  }
  return { config: !config.appid || config.appid === 'touristappid' ? '游客或未配置' : '已填写，归属待核实',
    subpackages: packages.length, entries: '入口文件存在' };
}

const example = { accountMatched: true, candidate: '1.2.0', online: null,
  approved: '1.2.0', gameFiling: '通过', appFiling: '管局审核中' };
assert.equal(assess(example), '核对小程序备案');
assert.equal(assess({ ...example, appFiling: '通过', candidate: '1.3.0' }), '核对目标版本审核');
assert.equal(assess({ ...example, appFiling: '通过' }), '回到后台检查发布入口与授权');
assert.equal(assess({ ...example, online: '1.2.0' }), '目标版本已在线');
console.log('虚构回执练习', assess(example));
if (process.argv[2]) console.log('本地工程检查', inspect(process.argv[2]));

# 从零做一个吸血鬼幸存者类型的刷刷肉鸽游戏

我用 **4C 和 Astra** 制作微信小游戏，把制作过程和踩过的坑整理了一下，发上来和大家分享。

共 **6 篇教程、6 个 Skill 和 24 段提示词**，每篇都配了能在本地运行的示例。

[上手指南](START.md) · [下载完整仓库](https://github.com/zbb17910-pixel/AI-WeChat-Minigame-Playbook/archive/refs/heads/main.zip) · [联调练习](INTEGRATION.md) · [验收记录](templates/acceptance.md)

## 按问题选择章节

| 教程 | 你会做什么 | 配套资料 |
| --- | --- | --- |
| [01　双端输入与战斗循环](.agents/skills/wx-survivor/references/guide.md) | 把移动、自动攻击、升级、失败重开做成同一局，两端共享规则。 | [Skill](.agents/skills/wx-survivor/SKILL.md) · [提示词](.agents/skills/wx-survivor/references/prompts.md) · [示例](.agents/skills/wx-survivor/scripts/demo.js) |
| [02　升级曲线与掉落](.agents/skills/wx-progression/references/guide.md) | 用固定收入重放升级时间，检查升级、宝箱、商店与抽奖的候选池。 | [Skill](.agents/skills/wx-progression/SKILL.md) · [提示词](.agents/skills/wx-progression/references/prompts.md) · [示例](.agents/skills/wx-progression/scripts/demo.js) |
| [03　技能进化与战斗反馈](.agents/skills/wx-combat-fx/references/guide.md) | 让二段效果沿用首次命中位置，扩大范围时保持角色清晰。 | [Skill](.agents/skills/wx-combat-fx/SKILL.md) · [提示词](.agents/skills/wx-combat-fx/references/prompts.md) · [示例](.agents/skills/wx-combat-fx/scripts/demo.js) |
| [04　屏外刷怪与性能](.agents/skills/wx-frame-budget/references/guide.md) | 对照空间网格和全量扫描，检查跨格首领、经验堆积和帧时尖峰。 | [Skill](.agents/skills/wx-frame-budget/SKILL.md) · [提示词](.agents/skills/wx-frame-budget/references/prompts.md) · [示例](.agents/skills/wx-frame-budget/scripts/demo.js) |
| [05　每日排行与奖励](.agents/skills/wx-daily-ranking/references/guide.md) | 算清跨难度获奖、同分、重复提交、断线重试和跨日归属。 | [Skill](.agents/skills/wx-daily-ranking/SKILL.md) · [提示词](.agents/skills/wx-daily-ranking/references/prompts.md) · [示例](.agents/skills/wx-daily-ranking/scripts/demo.js) |
| [06　打包、备案与发布](.agents/skills/wx-game-release/references/guide.md) | 检查入口与分包，分别核对两项备案、审核版本和线上版本。 | [Skill](.agents/skills/wx-game-release/SKILL.md) · [提示词](.agents/skills/wx-game-release/references/prompts.md) · [示例](.agents/skills/wx-game-release/scripts/demo.js) |

## 第一次用 Skill

在仓库根目录打开 Codex，输入下面这段话。已有游戏工程也可以单独复制一个技能文件夹，详见[使用方式](START.md)。

```text
$wx-survivor
运行第一篇的坐标换算脚本，解释为什么同一个逻辑中心在两台设备上的触点不同。
再增加一个横屏案例，检查画面左右留白处的点击会不会让角色移动。
```

在仓库根目录用 Node.js 18 或更高版本运行全部离线练习，无需安装第三方依赖。

```sh
node run-examples.js
```

本仓库的教程和教学示例按 [MIT 许可](LICENSE)开放。

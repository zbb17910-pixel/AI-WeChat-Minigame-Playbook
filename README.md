# 从零开始，用 AI 做一款微信生存小游戏

如果一局中刷怪速度和升级速度同时变化，该如何定位原因？直接增加刷怪量，地上的经验球也会跟着变多。怎样让战斗更紧张，同时放慢升级速度？第二篇用同一份经验收入回放两条成长曲线，你可以自己跑一遍，看看第 3、4、9 分钟各差多少级。

这里把开发过程中遇到的问题整理成 **6 篇中文教程、6 个独立 Skill 和 24 段提示词**。第一篇附带一款可以直接玩的小游戏《守灯夜行》，其余五篇各有一个独立实验。可以从一局游戏开始，也可以直接查自己遇到的问题。

[上手指南](START.md) · [下载完整仓库](https://github.com/zbb17910-pixel/AI-WeChat-Minigame-Playbook/archive/refs/heads/main.zip) · [联调练习](INTEGRATION.md) · [验收记录](templates/acceptance.md)

## 先玩一局《守灯夜行》

下载并解压，双击根目录的 [play.html](play.html)。点「出发」，按住拖动灯笼，靠近的游魂会自动消散。红圈填满前离开，升级时从连发、远照和轻行中选一个，活过 45 秒。

<p align="center">
  <img src="images/start.png" width="29%" alt="月夜中的灯笼和出发按钮">
  <img src="images/play.png" width="29%" alt="游魂接近，红圈显示危险落点">
  <img src="images/choice.png" width="29%" alt="升级时的三种强化选项">
</p>

这三张图来自教学版的网页运行画面。想在微信里试，请按[双端导入步骤](START.md)打开同目录下的小游戏工程。

## 按问题选择章节

| 教程 | 你会做什么 | 配套资料 |
| --- | --- | --- |
| [01　双端可玩原型](.agents/skills/wx-survivor/references/guide.md) | 把移动、自动攻击、升级、失败重开做成同一局，两端共享规则。 | [Skill](.agents/skills/wx-survivor/SKILL.md) · [提示词](.agents/skills/wx-survivor/references/prompts.md) · [示例](.agents/skills/wx-survivor/scripts/demo.js) |
| [02　升级曲线与掉落](.agents/skills/wx-progression/references/guide.md) | 用固定收入重放升级时间，检查升级、宝箱、商店与抽奖的候选池。 | [Skill](.agents/skills/wx-progression/SKILL.md) · [提示词](.agents/skills/wx-progression/references/prompts.md) · [示例](.agents/skills/wx-progression/scripts/demo.js) |
| [03　技能进化与战斗反馈](.agents/skills/wx-combat-fx/references/guide.md) | 让二段效果沿用首次命中位置，扩大范围时保持角色清晰。 | [Skill](.agents/skills/wx-combat-fx/SKILL.md) · [提示词](.agents/skills/wx-combat-fx/references/prompts.md) · [示例](.agents/skills/wx-combat-fx/scripts/demo.js) |
| [04　屏外刷怪与性能](.agents/skills/wx-frame-budget/references/guide.md) | 对照空间网格和全量扫描，检查跨格首领、经验堆积和帧时尖峰。 | [Skill](.agents/skills/wx-frame-budget/SKILL.md) · [提示词](.agents/skills/wx-frame-budget/references/prompts.md) · [示例](.agents/skills/wx-frame-budget/scripts/demo.js) |
| [05　每日排行与奖励](.agents/skills/wx-daily-ranking/references/guide.md) | 算清跨难度获奖、同分、重复提交、断线重试和跨日归属。 | [Skill](.agents/skills/wx-daily-ranking/SKILL.md) · [提示词](.agents/skills/wx-daily-ranking/references/prompts.md) · [示例](.agents/skills/wx-daily-ranking/scripts/demo.js) |
| [06　打包、备案与发布](.agents/skills/wx-game-release/references/guide.md) | 检查入口与分包，分别核对两项备案、审核版本和线上版本。 | [Skill](.agents/skills/wx-game-release/SKILL.md) · [提示词](.agents/skills/wx-game-release/references/prompts.md) · [示例](.agents/skills/wx-game-release/scripts/demo.js) |

## 第一次用 Skill

在仓库根目录打开 Codex，输入下面这段话。已有游戏工程也可以单独复制一个技能文件夹，详见[使用方式](START.md)。

```text
$wx-survivor
先运行守灯示例，找到决定红圈范围和预警时长的代码。
把预警时间缩短一点，用相同种子分别验证站着不动和主动移动的结果。
告诉我改动了哪里，以及怎样撤回这次调参。
```

在仓库根目录用 Node.js 18 或更高版本运行全部离线练习，无需安装第三方依赖。

```sh
node run-examples.js
```

本仓库按 [MIT 许可](LICENSE)开放新写的教程和教学示例。

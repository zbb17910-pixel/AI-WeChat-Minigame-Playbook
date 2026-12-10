# 从下载到第一次改动

## 用浏览器试玩

1. 下载仓库并完整解压，保留以点开头的 `.agents` 目录。双击根目录的 [play.html](play.html)。在 GitHub 上单击 HTML 文件通常会打开源码。
2. 选择「出发」，再按下拖动灯笼。首次升级时观察倒计时，挑一张卡片后游戏继续。遇到红圈，朝空处移动。
3. 打开[规则文件](.agents/skills/wx-survivor/examples/lantern/game/core.js)，找到 `nextWarning: 5`，将首次预警调整到 3 秒。刷新后观察第一次红圈出现的时间。实验后恢复原值，再运行全部示例。

## 导入微信开发者工具

选择导入小游戏，目录定位到 `.agents/skills/wx-survivor/examples/lantern`，这一层有 [project.config.json](.agents/skills/wx-survivor/examples/lantern/project.config.json)。如果选择器隐藏该目录，把整个 `lantern` 文件夹复制到一个容易找到的位置。

项目类型为 `game`，源码根为 `game/`。工具如要求选择账号，使用自己有权限的测试项目。示例随附游客配置。把真实配置与生成的私人配置保存在自己的工作副本。

先在模拟器检查画面与输入。再用可预览的账号在手机上走完开局、升级、切后台、回来继续、结算和再来一局。菜单胶囊压住暂停键时，记录窗口、安全区和胶囊矩形，再检查[微信入口](.agents/skills/wx-survivor/examples/lantern/game/game.js)传给 resize 的偏移。

## 选择一个适合当前问题的 Skill

打开仓库根目录，支持仓库级技能的 Codex 会从 `.agents/skills/` 发现这些技能。要用于另一个工程，把所选技能的整个目录复制到目标工程的 `.agents/skills/`，例如 `.agents/skills/wx-progression/SKILL.md`。遇到同名文件先比较差异。详情见 [Codex Skills 文档](https://developers.openai.com/codex/skills/)。

每篇有起步、实现、排错和验收四段提示词。先挑一段，附上目标和复现条件。普通聊天工具也可以删掉以 $ 开头的调用行，把指南和相关片段一并提供。调用发行技能本身只提供工作方法，实际提审、签署与发布仍需相应授权。

## 运行单项练习

在根目录打开终端，任选一行执行。

```sh
node .agents/skills/wx-survivor/scripts/demo.js
node .agents/skills/wx-progression/scripts/demo.js
node .agents/skills/wx-combat-fx/scripts/demo.js
node .agents/skills/wx-frame-budget/scripts/demo.js
node .agents/skills/wx-daily-ranking/scripts/demo.js
node .agents/skills/wx-game-release/scripts/demo.js .agents/skills/wx-survivor/examples/lantern
```

第一项会运行两种打法。中间四项使用固定教学数据。最后一项先判断一组虚构的发布状态，再读取给定目录里的工程配置。脚本报错时先确认当前目录、Node.js 版本与完整文件结构。

[返回目录](README.md) · [把章节练习接进同一局](INTEGRATION.md)

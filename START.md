# 使用指南

下载并解压仓库，保留以点开头的 `.agents` 目录。可以从[教程目录](README.md)选择问题，也可以在仓库根目录执行 `node run-examples.js`，一次核对六项离线练习。需要 Node.js 18 或更高版本。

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
node .agents/skills/wx-game-release/scripts/demo.js
```

第一项检查网页和手机的触点换算。中间四项使用固定教学数据。最后一项判断虚构的发布状态，也可以按[发行指南](.agents/skills/wx-game-release/references/guide.md)传入自己的工程目录检查配置。脚本报错时先确认当前目录、Node.js 版本与完整文件结构。

[返回目录](README.md) · [把章节练习接进同一局](INTEGRATION.md)

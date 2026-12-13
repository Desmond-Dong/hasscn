---
title: 禁用 Recorder
action: recorder.disable
domain: recorder
description: 停止将事件和状态变更记录到数据库中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - recorder.enable
  - recorder.purge
  - recorder.purge_entities
  - recorder.get_statistics
search: false
---

# 禁用 Recorder

使用此操作可停止 Recorder 将事件和状态变更保存到数据库。当你希望在一段嘈杂或临时的时段内跳过记录时，这会很有用，例如在运行测试时，否则数据库会被你并不需要保留的值填满。

只有具有管理员权限的用户才能运行此操作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中禁用 Recorder：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们会在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在动作列表中，搜索并选择 **Recorder: 禁用 Recorder**。
6. 选择 **保存**。

### 界面中的选项

此操作没有选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此操作称为 `recorder.disable`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: recorder.disable
```

</details>

### YAML 中的选项

此操作没有选项。

## 须知

- 记录会一直保持禁用，直到你调用 [启用 Recorder](/home-assistant/actions/recorder.enable/) 操作或重启 Home Assistant。重启后，记录会再次启用。
- 在 Recorder 禁用期间发生的任何事件和状态变更都不会被存储，因此它们不会出现在你的历史记录中。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::













## 相关动作

探索相关动作：



- [启用 Recorder](/home-assistant/actions/recorder.enable/)：恢复将事件和状态变化记录到数据库。




- [清理 Recorder 数据库](/home-assistant/actions/recorder.purge/)：从 Recorder 数据库中清理旧数据。




- [清除 Recorder 实体](/home-assistant/actions/recorder.purge_entities/)：删除特定实体、域或匹配模式所对应的已记录数据。




- [获取 Recorder 统计数据](/home-assistant/actions/recorder.get_statistics/)：获取一个或多个实体的长期统计数据。

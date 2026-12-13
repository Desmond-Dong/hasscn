---
title: 释放技能
action: habitica.cast_skill
domain: habitica
response: optional
description: 对任务使用你的 Habitica 角色的技能或法术。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 释放技能

使用此动作将你的 Habitica 角色的技能或法术释放到特定任务上，影响其进度或状态。只能使用你的角色职业可用的技能。

此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中释放技能：

1. 进入 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Habitica: 释放技能**。
6. 选择角色的 **配置条目**、要释放的 **技能**，以及要对其释放的 **任务**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

可用技能取决于你的角色职业：

- **盗贼（Rogue）**：`pickpocket`、`backstab`
- **战士（Warrior）**：`smash`
- **法师（Mage）**：`fireball`

### 用户界面中的选项

- **`Config entry`**（必需）：释放技能的 Habitica 角色。
- **`Skill`**（必需）：要释放的技能或法术。只能使用你的角色职业可用的技能。
- **`Task name`**（必需）：按名称、任务 ID 或别名定位的任务。支持的任务类型为待办事项、习惯和每日任务。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作引用为 `habitica.cast_skill`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: habitica.cast_skill
  data:
    config_entry: 6b4be47a1fa7c3764f14cf756dc9899d
    skill: fireball
    task: "Write a report"
```

</details>

要使用任务别名，请在 Habitica 网页客户端的 **设置** > **站点数据** 下启用 **开发者模式**。任务别名只能在 Habitica 网页客户端中编辑。

### YAML 中的选项

- **`config_entry`**（`string`，必需）：释放技能的 Habitica 角色。
- **`skill`**（`string`，必需）：要释放的技能或法术。可以是 pickpocket、backstab、smash 或 fireball 之一。只能使用你的角色职业可用的技能。
- **`task`**（`string`，必需）：按名称、任务 ID 或别名定位的任务。支持的任务类型 为待办事项、习惯和每日任务。

## 响应数据

此动作可以返回数据。响应变量是可选的。如果设置了它，可以在同一自动化或脚本的后续步骤中使用这些数据。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

---
title: 更新习惯
action: habitica.update_habit
domain: habitica
response: optional
description: 为您的 Habitica 角色更新一个现有习惯。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 更新习惯

使用此动作为所选的 Habitica 角色更新特定习惯。

此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中更新习惯：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Habitica: 更新习惯**。
6. 选择角色的 **配置条目** 和要更新的习惯的 **任务名称**。然后设置您想要更改的值。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

## 用户界面中的选项

- **`Select character`**（必需）：拥有该习惯的 Habitica 角色。
- **`Task name`**（必需）：要按名称、任务 ID 或别名更新的习惯。
- **`Rename`**（可选）：习惯的新标题。
- **`Notes`**（可选）：习惯的新备注。
- **`Rewards or losses`**（可选）：该习惯是良好且有奖励的（正面）、不良且有惩罚的（负面），还是两者兼有。
- **`Difficulty`**（可选）：更新习惯的难度。可选：trivial（微不足道）、easy（简单）、medium（中等）或 hard（困难）。
- **`Counter reset`**（可选）：更新习惯计数器的重置时间。可选：daily（每日）、weekly（每周）或 monthly（每月）。
- **`Add tags`**（可选）：为习惯添加标签。如果标签尚不存在，则会创建它。
- **`Remove tags`**（可选）：从习惯中移除标签。
- **`Adjust positive counter`**（可选）：更新正面习惯的向上计数器。
- **`Adjust negative counter`**（可选）：更新负面习惯的向下计数器。
- **`Task alias`**（可选）：用于代替名称或任务 ID 的别名。仅支持连字符、下划线和字母数字字符。该别名在您的所有任务中必须是唯一的。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作引用为 `habitica.update_habit`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: habitica.update_habit
  data:
    config_entry: 6b4be47a1fa7c3764f14cf756dc9899d
    task: "Drink water"
    priority: medium
```

</details>

## YAML 中的选项

- **`config_entry`**（`string`，必需）：拥有该习惯的 Habitica 角色。
- **`task`**（`string`，必需）：要按名称、任务 ID 或别名更新的习惯。
- **`rename`**（`string`，可选）：习惯的新标题。
- **`notes`**（`string`，可选）：习惯的新备注。
- **`up_down`**（`[string, list]`，可选）：更新习惯是正面、负面还是两者兼有。可选 up 和 down 中的一个或多个。
- **`priority`**（`string`，可选）：更新习惯的难度。可选：trivial、easy、medium 或 hard。
- **`frequency`**（`string`，可选）：更新习惯计数器的重置时间。可选：daily、weekly 或 monthly。
- **`tag`**（`[string, list]`，可选）：为习惯添加标签。如果标签尚不存在，则会创建它。
- **`remove_tag`**（`[string, list]`，可选）：从习惯中移除标签。
- **`counter_up`**（`integer`，可选）：更新正面习惯的向上计数器。
- **`counter_down`**（`integer`，可选）：更新负面习惯的向下计数器。
- **`alias`**（`string`，可选）：用于代替名称或任务 ID 的别名。仅支持连字符、下划线和字母数字字符。 该别名在您的所有任务中必须是唯一的。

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

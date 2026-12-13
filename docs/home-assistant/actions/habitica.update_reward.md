---
title: 更新奖励
action: habitica.update_reward
domain: habitica
response: optional
description: 更新你的 Habitica 角色现有的自定义奖励。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 更新奖励

使用此动作可以更新所选 Habitica 角色的某个自定义奖励。

此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中更新奖励：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在别的内容调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Habitica: 更新奖励**。
6. 选择角色的 **配置条目** 以及要更新的奖励的 **任务名称**。然后设置你想要更改的值。
7. 选择 **保存**。

此动作不支持目标。在界面中，不会提示你选择区域、设备、实体或标签。

## 界面中的选项

- **`选择角色`**（必需）：拥有该奖励的 Habitica 角色。
- **`任务名称`**（必需）：要更新的奖励，可通过名称、任务 ID 或别名指定。
- **`重命名`**（可选）：奖励的新标题。
- **`备注`**（可选）：奖励的新备注。
- **`花费`**（可选）：奖励的金币花费。
- **`添加标签`**（可选）：为奖励添加标签。如果标签尚不存在，则会创建它。
- **`移除标签`**（可选）：从奖励中移除标签。
- **`任务别名`**（可选）：用于代替名称或任务 ID 的别名。仅支持短横线、下划线和字母数字字符。该别名在你的所有任务中必须唯一。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `habitica.update_reward`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: habitica.update_reward
  data:
    config_entry: 6b4be47a1fa7c3764f14cf756dc9899d
    task: "Watch a movie"
    cost: 75
```

</details>

## YAML 中的选项

- **`config_entry`**（`string`，必需）：拥有该奖励的 Habitica 角色。
- **`task`**（`string`，必需）：要更新的奖励，可通过名称、任务 ID 或别名指定。
- **`rename`**（`string`，可选）：奖励的新标题。
- **`notes`**（`string`，可选）：奖励的新备注。
- **`cost`**（`float`，可选）：奖励的金币花费。
- **`tag`**（`[string, list]`，可选）：为奖励添加标签。如果标签尚不存在，则会创建它。
- **`remove_tag`**（`[string, list]`，可选）：从奖励中移除标签。
- **`alias`**（`string`，可选）：用于代替名称或任务 ID 的别名。仅支持短横线、下划线和字母数字字符。 该别名在你的所有任务中必须唯一。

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

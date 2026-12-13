---
title: 发送表情回应
action: bring.send_reaction
domain: bring
description: 向 Bring! 列表上的最近动态发送表情回应。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - bring.send_message
search: false
---

# 发送表情回应

使用此动作向 Bring! 购物列表上的最近动态发送表情回应，例如 👍 或 ❤️。表情回应让共享列表的成员可以快速确认更新。

这在自动化中非常实用，例如在有人完成购物时自动发送点赞表情。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本发送表情回应：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Bring!: Send reaction**。
6. 选择 Bring! 的 **Activities** 事件实体，以对其最近的动态作出回应。
7. 选择您要发送的 **表情回应**。
8. 选择 **保存**。

### 界面中的选项

- **`Activities`**（必需）：用于对其最近动态作出回应的 Bring! activities 事件实体。
- **`Reaction`**（必需）：要发送的表情回应。可选择 👍（点赞）、🧐（单片眼镜）、🤤（流口水）或 ❤️（爱心）。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `bring.send_reaction`。基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: bring.send_reaction
  data:
    entity_id: event.bring_shopping_list_activities
    reaction: heart
```

</details>

这会向所选列表上的最近动态发送爱心回应。

### YAML 中的选项

- **`entity_id`**（`string`，必需）：用于对其最近动态作出回应的 Bring! activities 事件实体。
- **`reaction`**（`string`，必需）：要发送的表情回应。可选 `thumbs_up`、`monocle`、`drooling` 或 `heart`。

## 了解更多

- 表情回应会发送到列表上最近的动态，即 activities 事件实体所报告的动态。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：购物列表更新时发送爱心回应

当购物列表的 activities 事件在有人添加或移除条目时触发，自动发送 ❤️ 回应以确认更新，无需打开应用。

- **触发器**：状态改变：`event.shoppinglist_activities`
- **动作**：Bring!: Send reaction
  - **表情回应**：`heart`

<details>
<summary>购物清单更新时作出响应的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "React with heart when shopping list is updated"
  triggers:
    - trigger: state
      entity_id: event.shoppinglist_activities
  actions:
    - action: bring.send_reaction
      target:
        entity_id: event.shoppinglist_activities
      data:
        reaction: heart
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [发送通知](/home-assistant/actions/bring.send_message/)：向共享 Bring! 列表的成员发送推送通知。

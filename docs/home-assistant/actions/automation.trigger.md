---
title: 触发自动化
action: automation.trigger
domain: automation
description: 运行自动化的动作。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - automation.turn_on
  - automation.turn_off
  - automation.reload
search: false
---

# 触发自动化

使用此动作可以立即运行自动化的动作，而无需等待其 触发器。这对于测试自动化，或从另一个自动化中复用某个自动化非常有用。

默认情况下会跳过自动化的条件，因此其动作总是会运行。如果您希望先检查条件，请关闭**跳过条件**。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中运行自动化：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器。它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您想要控制的内容。在**按目标**下（参见[目标](#targets)），选择您想要运行的自动化。
6. 从该目标显示的动作中，选择**触发自动化**。
7. _可选_：如果您希望检查自动化的条件，请关闭**跳过条件**。
8. 选择**保存**。

### UI 中的选项

- **`Skip conditions`**（可选）：是否跳过自动化的条件。默认开启，因此即使条件不满足，动作也会运行。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `automation.trigger`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: automation.trigger
  target:
    entity_id: automation.evening_routine
```

</details>

这将运行 `automation.evening_routine` 的动作，无论其条件如何。

要先检查条件，请将 `skip_condition` 设置为 `false`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: automation.trigger
  target:
    entity_id: automation.evening_routine
  data:
    skip_condition: false
```

</details>

### YAML 中的选项

- **`skip_condition`**（`boolean`，可选，默认 `true`）：是否跳过自动化的条件。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 automation 实体 运行动作。

- **实体**：一个特定的 automation 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 automation 实体。
- **区域**：某个房间或区域中的所有 automation 实体。
- **楼层**：某个楼层上的所有 automation 实体。
- **标签**：共享某个标签的所有 automation 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 automation 实体。

## 了解更多

- 即使自动化已关闭，它也会运行。
- `trigger` 变量会被设置，但它不包含 `id` 或任何其他触发器数据。读取诸如 `trigger.id` 或 `trigger.to_state.state` 之类值的模板将不会获得值，或者会报错。如果动作依赖于触发器变量，请记住这一点。
- 要从多个地方运行相同的步骤，脚本通常比触发自动化更合适。参见[打开脚本](/home-assistant/actions/script.turn_on/)。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：通过按钮运行晚间例程

当有人按下按钮时，复用现有的晚间例程自动化。

- **触发器**：接收到事件
  - **目标**：走廊按钮
  - **事件类型**：单击
- **动作**：自动化：触发自动化
  - **目标**：晚间例程

<details>
<summary>显示示例 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  - alias: "Run the evening routine from the hallway button"
    triggers:
      - trigger: event.received
        target:
          entity_id: event.hallway_button
        options:
          event_type:
            - single_press
    actions:
      - action: automation.trigger
        target:
          entity_id: automation.evening_routine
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



- [开启自动化](/home-assistant/actions/automation.turn_on/)：启用一个自动化。




- [关闭自动化](/home-assistant/actions/automation.turn_off/)：禁用一个自动化。




- [重新加载自动化](/home-assistant/actions/automation.reload/)：重新加载自动化配置。

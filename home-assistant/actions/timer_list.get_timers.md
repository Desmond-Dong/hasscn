> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 获取定时器

使用此动作读取列表中的定时器。结果包括定时器 ID、名称、状态和计时详情。您可以在后续的定时器动作中使用这些 ID。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

前提条件：必须有一个集成提供支持此动作的[定时器列表实体（entity）](/home-assistant/integrations/timer_list/index.md)。

1. 前往 [![Open 设置 > 自动化与场景 in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 对于新的自动化，在 **当** 部分添加一个触发器。脚本不需要触发器。
4. 在自动化的 **然后执行** 部分，或脚本的 **序列** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择定时器列表。
6. 从该目标显示的动作中，选择 **获取定时器**。
7. 可选择要返回的 **状态** 值。
8. 设置一个响应变量来存储返回的数据。
9. 选择 **保存**。

### UI 中的选项

<!-- textlint-disable terminology -->

- **`Status`**（可选）：选择 Active（活动）、Paused（已暂停）、Finished（已完成）或 Cancelled（已取消）。您可以选择多个状态。默认情况下，包含所有状态。

<!-- textlint-enable terminology -->

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md) 和 [脚本](/home-assistant/docs/script/index.md)。

使用 `timer_list.get_timers` 作为 `action` 值。将列表选择放在 `target` 下，将以下字段放在 `data` 下。

将 `timer_list.kitchen` 替换为您的集成提供的列表。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: timer_list.get_timers
  target:
    entity_id: timer_list.kitchen
  data:
    status: active
  response_variable: timers
```

</details>

### YAML 中的选项

- **`status`**（`[string, list]`，可选）：使用 `active`、`paused`、`finished` 或 `cancelled`。列表可以包含多个状态。默认情况下，包含所有状态。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 timer list 运行动作。

- **实体**：一个特定的 timer list，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 timer list。
- **区域**：某个房间或区域中的所有 timer list。
- **楼层**：某个楼层上的所有 timer list。
- **标签**：共享某个标签的所有 timer list。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，你可以排除某个区域中的一个 timer list。

## 动作响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/index.md#action-response-data)。

响应是一个以目标实体 ID 为键的映射。每个条目包含一个 `timers` 列表，其中包含匹配的[定时器详情](/home-assistant/integrations/timer_list/index.md#timer-details)。

## 相关信息

- 如果没有状态筛选，此动作将返回所有定时器，包括已归档的项目。空筛选也会返回所有定时器。
- 可用的动作取决于提供定时器列表的集成。

## 亲自试一试

准备好测试了吗？打开 [![Open Settings > Tools > Actions in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

这些示例需要由另一个集成提供的定时器列表。请将实体 ID 替换为您自己的。

### 自动化：早上检查活动的厨房定时器

在 08:00，发送一条包含活动厨房定时器数量的通知。需要一个通知实体；请将 `notify.my_device` 替换为您自己的。

- **触发器**：时间，在 08:00
- **动作**：获取定时器
  - **目标**：厨房定时器（`timer_list.kitchen`）
  - **状态**：Active（活动）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>此自动化的 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Check active kitchen timers in the morning"
  triggers:
    - trigger: time
      at: "08:00:00"
  actions:
    - action: timer_list.get_timers
      target:
        entity_id: timer_list.kitchen
      data:
        status: active
      response_variable: timers
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          {{ timers['timer_list.kitchen']['timers'] | count }}
          active kitchen timers.
```

</details>

</details>

### 自动化：晚上检查已暂停的厨房定时器

在 21:00，仅当至少有一个厨房定时器仍处于暂停状态时，才发送通知。需要一个通知实体；请将 `notify.my_device` 替换为您自己的。

- **触发器**：时间，在 21:00
- **动作**：获取定时器
  - **目标**：厨房定时器（`timer_list.kitchen`）
  - **状态**：Paused（已暂停）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>此自动化的 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Check paused kitchen timers in the evening"
  triggers:
    - trigger: time
      at: "21:00:00"
  actions:
    - action: timer_list.get_timers
      target:
        entity_id: timer_list.kitchen
      data:
        status: paused
      response_variable: timers
    - condition: template
      value_template: "{{ timers['timer_list.kitchen']['timers'] | count > 0 }}"
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          {{ timers['timer_list.kitchen']['timers'] | count }}
          paused kitchen timers.
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

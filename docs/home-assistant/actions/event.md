---
title: 触发手动事件
action: event
domain: built_in
description: 触发一个自定义事件，其他自动化可以对其作出响应。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - logbook.log
search: false
---

# 触发手动事件

使用此动作触发一个[事件](/home-assistant/docs/configuration/events/)。其他自动化可以通过[**收到手动事件**触发器](/home-assistant/triggers/event/)对其作出响应。这样，一个自动化或脚本就可以告诉另一个自动化或脚本发生了某件事，并传递数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您填写几个选项并保存。 无需 YAML 知识。

要从自动化或脚本中触发事件：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/) 并选择一个自动化。要编辑脚本，请转到 **脚本** 标签页并选择该脚本。
2. 在自动化的 **然后执行** 部分，或脚本的 **序列** 部分，选择 **添加动作**。
3. 搜索并选择 **触发手动事件**。
4. 在 **事件类型** 中，输入事件名称，例如 `event_light_state_changed`。
5. 可选：在 **事件数据** 中，以 YAML 输入要随事件发送的数据。
6. 选择 **保存**。

### UI 中的选项

- **`事件类型`**（必需）：要触发的事件名称。
- **`事件数据`**（可选）：要随事件发送的数据，以 YAML 中的键和值表示。值可以是模板。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，使用 `event` 指定事件类型，并可选择使用 `event_data`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  event: MY_EVENT
  event_data:
    room: kitchen
```

</details>

`event_data` 中的值可以是模板。

### YAML 中的选项

- **`event`**（`string`，必需）：要触发的事件名称。
- **`event_data`**（`map`，可选）：要随事件发送的数据。值可以是模板。

## 须知

- 要手动触发事件（例如测试会对该事件作出响应的自动化），请转到 [![Open **Settings** > **Tools** > **Events** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_events.svg)](https://my.home-assistant.io/redirect/tools_events/)。有关详细信息，请参阅[触发事件](/home-assistant/docs/tools/dev-tools/#firing-an-event)。
- 要向 **活动** 面板添加条目，请使用[**记录活动**](/home-assistant/actions/logbook.log/)动作。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当开关打开时触发自定义事件

当厨房开关打开时，此自动化会触发自定义事件 `event_light_state_changed`，并将新状态作为事件数据。这些动作也可以属于某个脚本。

<details>
<summary>YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Fire event"
  triggers:
    - trigger: state
      entity_id: switch.kitchen
      to: "on"
  actions:
    - event: event_light_state_changed
      event_data:
        state: "on"
```

</details>

</details>

### 自动化：对自定义事件作出响应

此自动化通过[**收到手动事件**触发器](/home-assistant/triggers/event/)对 `event_light_state_changed` 作出响应，并在通知中使用事件数据中的 `state`。有关可使用的数据，请参阅[可用的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

<details>
<summary>YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Capture event"
  triggers:
    - trigger: event
      event_type: event_light_state_changed
  actions:
    - action: notify.notify
      data:
        message: "The kitchen light is turned {{ trigger.event.data.state }}."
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



- [记录活动](/home-assistant/actions/logbook.log/)：向活动面板添加自定义条目。

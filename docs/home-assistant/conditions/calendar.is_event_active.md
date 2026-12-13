---
title: 日历事件进行中
condition: calendar.is_event_active
domain: calendar
description: 测试一个或多个日历是否有正在进行的事件。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 日历事件进行中

当某个日历实体有正在进行的事件时，**日历事件进行中**（Calendar event is active）条件通过。使用它可以限制自动化，使其仅在特定日历事件已开始且尚未结束时运行。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中搜索并选择 **日历事件进行中**。
5. 在 **目标** 下，选择一个日历实体、区域、楼层或标签。
6. 如果选择了多个目标，在 **条件通过条件** 下选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，设置事件必须处于活动状态多长时间后条件才通过。
8. 选择 **保存**。

### 界面中的选项

- **`Condition passes if`**：当目标为多个日历时，控制结果的组合方式。选择 **任意** 表示只要至少一个目标日历有正在进行的事件即通过，选择 **全部** 表示只有所有日历都有正在进行的事件才通过。
- **`For at least`**：事件必须处于活动状态多长时间后条件才通过。默认为 `0` 小时、`00` 分钟和 `00` 秒。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `calendar.is_event_active`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: calendar.is_event_active
  target:
    entity_id: calendar.my_calendar
```

</details>

当 `calendar.my_calendar` 的事件正在进行时，此条件通过。

### YAML 中的选项

- **`behavior`**（`string`，可选，默认 `any`）：当目标为多个日历时，控制结果的组合方式。接受 `all` 或 `any`。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：事件必须处于活动状态多长时间后条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 calendar 实体。

- **实体**：一个特定的 calendar 实体，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 calendar 实体。
- **区域**：某个房间或区域中的每个 calendar 实体。
- **楼层**：某个楼层上的每个 calendar 实体。
- **标签**：共享某个标签的每个 calendar 实体。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 calendar 实体。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当没有日历事件进行时，发送日落跑步提醒

在日落前半小时，如果日历中没有正在进行的事件，此自动化会向手机发送通知，提醒去进行日落跑步。

- **触发器**：日落
  - **偏移**：之前
  - **时长**：`00:30:00`
- **条件**：日历事件进行中
  - **块**：非
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>没有活动日历事件时发送日落跑步提醒的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Send reminder for a sunset run if no calendar event is active"
  triggers:
    - trigger: sun.sunset
      options:
        offset:
          minutes: 30
        offset_type: before
  conditions:
    - condition: not
      conditions:
        - condition: calendar.is_event_active
          target:
            entity_id: calendar.my_calendar
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: Let's go for a sunset run!
```

</details>

</details>

## 仍然遇到问题？

要找出条件未通过的原因，可以在自动化编辑器中实时检查该条件，并查看本次运行的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些方法都没有帮助，Home Assistant 社区可以快速为你提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖并附上你正在使用的条件以及你期望的结果，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
当你用通俗的语言描述自己的需求时，像 ChatGPT 或 Claude 这样的 AI 助手也能解释条件，或为你推荐合适的条件。
:::

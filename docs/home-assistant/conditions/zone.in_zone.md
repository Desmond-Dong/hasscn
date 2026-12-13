---
title: 位于地理位置区域中
condition: zone.in_zone
domain: zone
description: 测试一个或多个人或设备追踪器是否位于某个地理位置区域中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - zone.not_in_zone
  - zone.occupancy_is_detected
search: false
---

# 位于地理位置区域中

当所选的人或设备追踪器位于所选的地理位置区域中时，**位于地理位置区域中**条件通过。使用它可以让自动化仅在某人在家、在工作地点，或在与该自动化相关的其他地理位置区域中时才继续执行。

当目标包含多个人或设备追踪器时，**检查时机**选项控制是有一个匹配目标即可，还是所有所选目标都必须位于该地理位置区域中。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中搜索并选择 **位于地理位置区域中**。
5. 选择要检查的内容。在 **按目标** 下，选择一个或多个人或设备追踪器。
6. 在 **地理位置区域** 下，选择要对照检查的地理位置区域。
7. 如果选择了多个目标，在 **检查时机** 下，选择 **任意** 或 **全部**。
8. 在 **至少持续** 下，可以设置目标必须在地理位置区域中停留多长时间后条件才通过。保持为零则条件立即通过。
9. 选择 **保存**。

### 用户界面中的选项

- **`Zone`**（必需）：要对照测试的地理位置区域。
- **`Check when`**（可选）：选择 **任意** 表示只要至少一个所选目标位于该地理位置区域中即通过，或选择 **全部** 表示只有所有所选目标都位于该地理位置区域中才通过。默认为 **任意**。
- **`For at least`**（可选）：目标必须在地理位置区域中停留多长时间后条件才通过。默认为零，即立即通过。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `zone.in_zone`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: zone.in_zone
  target:
    entity_id: person.nina
  options:
    zone: zone.home
```

</details>

当 `person.nina` 位于 `zone.home` 中时，此条件通过。

### YAML 中的选项

- **`zone`**（`string`，必需）：要对照测试的地理位置区域。
- **`behavior`**（`string`，可选，默认 `any`）：当目标包含多个人或设备追踪器时，控制结果的组合方式。接受 `any` 或 `all`。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：目标必须在地理位置区域中停留多长时间后条件才通过。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的人或设备追踪器。

- **实体（entity）**：一个特定的人或设备追踪器实体，例如 `person.nina` 或 `device_tracker.phone`。
- **设备（device）**：属于某个设备的所有匹配的人或设备追踪器实体。
- **区域（area）**：某个房间或区域中的所有匹配的人或设备追踪器实体。
- **楼层**：某个楼层上的所有匹配的人或设备追踪器实体。
- **标签**：共享某个标签的所有匹配的人或设备追踪器实体。

你也可以在一个条件中选择不同的目标类型。

### 多个目标时的行为

当目标包含多个人或设备追踪器时，**检查时机**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个所选的人或设备追踪器位于该地理位置区域中，条件即通过。
- **全部**：只有所有所选的人或设备追踪器都位于该地理位置区域中时，条件才通过。

## 了解更多

- 此条件使用人和设备追踪器实体报告的 `in_zones` 属性。

- 处于 `unavailable` 或 `unknown` 状态的 People and device trackers 会被跳过。使用 **Any** 时，只要其他目标 people and device trackers 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 people and device trackers 都匹配，条件才通过。如果所有目标 people and device trackers 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

- 要检查相反的状态，请使用[不在地理位置区域中](/home-assistant/conditions/zone.not_in_zone/)。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：仅当 Nina 在家时解锁侧门

当前门门磁传感器打开时，此自动化仅在 Nina 已经位于家庭地理位置区域中时才解锁侧门。

- **触发器**：状态改变
  - **目标**：前门门磁传感器（`binary_sensor.front_door`）
  - **到**：On
- **条件**：位于地理位置区域中
  - **目标**：Nina（`person.nina`）
  - **地理位置区域**：Home（`zone.home`）
- **动作**：解锁锁
  - **目标**：侧门（`lock.side_door`）

<details>
<summary>仅当 Nina 在家时解锁侧门的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Unlock the side door when Nina is home"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
  conditions:
    - condition: zone.in_zone
      target:
        entity_id: person.nina
      options:
        zone: zone.home
  actions:
    - action: lock.unlock
      target:
        entity_id: lock.side_door
```

</details>

</details>

### 自动化：当所有人都在工作地点时发送提醒

在 09:00，如果两个所选的人都位于工作地理位置区域中，此自动化会发送一条提醒。

- **触发器**：时间
  - **在时间**：`09:00`
- **条件**：位于地理位置区域中
  - **目标**：Nina 和 Alex
  - **地理位置区域**：Work（`zone.work`）
  - **检查时机**：全部
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>当所有人都在工作地点时发送提醒的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Send a reminder when everyone is at work"
  triggers:
    - trigger: time
      at: "09:00:00"
  conditions:
    - condition: zone.in_zone
      target:
        entity_id:
          - person.nina
          - person.alex
      options:
        zone: zone.work
        behavior: all
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Everyone is at work."
```

</details>

</details>

## 仍然遇到问题？

要找出条件未通过的原因，可以在自动化编辑器中实时检查该条件，并查看本次运行的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些方法都没有帮助，Home Assistant 社区可以快速为你提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖并附上你正在使用的条件以及你期望的结果，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
当你用通俗的语言描述自己的需求时，像 ChatGPT 或 Claude 这样的 AI 助手也能解释条件，或为你推荐合适的条件。
:::







## 相关条件

探索相关条件：



- [不在地理位置区域中](/home-assistant/conditions/zone.not_in_zone/)：测试一个或多个人员或设备跟踪器是否不在某个地理位置区域中。




- [检测到地理区域有人](/home-assistant/conditions/zone.occupancy_is_detected/)：测试一个或多个地理区域是否有人。

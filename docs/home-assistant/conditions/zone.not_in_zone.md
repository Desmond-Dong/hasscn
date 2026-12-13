---
title: 不在地理位置区域中
condition: zone.not_in_zone
domain: zone
description: 测试一个或多个人员或设备跟踪器是否不在某个地理位置区域中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - zone.in_zone
  - zone.occupancy_is_not_detected
search: false
---

# 不在地理位置区域中

当所选人员或设备跟踪器（device tracker）位于所选地理位置区域（zone）之外时，**不在地理位置区域中**条件通过。使用它可以让自动化仅在某个人离家、离开工作地点，或位于对该自动化重要的其他区域之外时才继续执行。

当您针对多个人员或设备跟踪器时，**检查时机**选项控制是一个匹配目标就足够，还是所有所选目标都必须在区域之外。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**不在地理位置区域中**。
5. 选择要检查的内容。在**按目标**下，选择一个或多个人员或设备跟踪器。
6. 在**地理位置区域**下，选择要对照检查的区域。
7. 如果您选择了多个目标，在**检查时机**下，选择**任意**或**全部**。
8. 在**至少持续**下，您可以设置目标必须在区域外多长时间后条件才通过。保持为零则条件立即通过。
9. 选择**保存**。

### 用户界面中的选项

- **`Zone`**（必需）：要对照测试的地理位置区域。
- **`Check when`**（可选）：选择**任意**表示只要至少一个所选目标在区域外即通过，或选择**全部**表示只有当所有所选目标都在区域外时才通过。默认为**任意**。
- **`For at least`**（可选）：目标必须在区域外多长时间后条件才通过。默认为零，即立即通过。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `zone.not_in_zone`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: zone.not_in_zone
  target:
    entity_id: person.nina
  options:
    zone: zone.home
```

</details>

当 `person.nina` 不在 `zone.home` 中时，此条件通过。

### YAML 中的选项

- **`zone`**（`string`，必需）：要对照测试的地理位置区域。
- **`behavior`**（`string`，可选，默认 `any`）：当针对多个人员或设备跟踪器时，控制结果的组合方式。接受 `any` 或 `all`。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：目标必须在区域外多长时间后条件才通过。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的人员或设备跟踪器。

- **实体（entity）**：一个特定的人员或设备跟踪器实体，例如 `person.nina` 或 `device_tracker.phone`。
- **设备（device）**：属于某个设备的所有匹配的人员或设备跟踪器实体。
- **区域（area）**：某个房间或区域中的所有匹配的人员或设备跟踪器实体。
- **楼层（floor）**：某个楼层上的所有匹配的人员或设备跟踪器实体。
- **标签（label）**：共享某个标签的所有匹配的人员或设备跟踪器实体。

您也可以在一个条件中选择不同的目标类型。

### 多个目标时的行为

当您针对多个人员或设备跟踪器时，**检查时机**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个所选人员或设备跟踪器在区域外，条件即通过。
- **全部**：只有当所有所选人员或设备跟踪器都在区域外时，条件才通过。

## 了解更多

- 此条件使用人员和设备跟踪器实体报告的 `in_zones` 属性。

- 处于 `unavailable` 或 `unknown` 状态的 People and device trackers 会被跳过。使用 **Any** 时，只要其他目标 people and device trackers 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 people and device trackers 都匹配，条件才通过。如果所有目标 people and device trackers 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

- 要检查相反的状态，请使用[在地理位置区域中](/home-assistant/conditions/zone.in_zone/)。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当 Nina 不在家时关闭办公室风扇

当家庭区域变为空时，如果 Nina 不在家庭区域中，此自动化会关闭办公室风扇。

- **触发器**：区域占用已清除
  - **地理位置区域**：Home（`zone.home`）
- **条件**：不在地理位置区域中
  - **目标**：Nina（`person.nina`）
  - **地理位置区域**：Home（`zone.home`）
- **动作**：关闭风扇
  - **目标**：办公室风扇（`fan.office`）

<details>
<summary>当 Nina 不在家时关闭办公室风扇的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn off the office fan when Nina is not home"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
  conditions:
    - condition: zone.not_in_zone
      target:
        entity_id: person.nina
      options:
        zone: zone.home
  actions:
    - action: fan.turn_off
      target:
        entity_id: fan.office
```

</details>

</details>

### 自动化：早上手机不在学校时发送通知

在 08:30，如果被跟踪的手机不在学校区域中，此自动化会发送通知。

- **触发器**：时间
  - **在时间**：`08:30`
- **条件**：不在地理位置区域中
  - **目标**：手机（`device_tracker.phone`）
  - **地理位置区域**：School（`zone.school`）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>手机不在学校时发送通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify if a phone is not at school"
  triggers:
    - trigger: time
      at: "08:30:00"
  conditions:
    - condition: zone.not_in_zone
      target:
        entity_id: device_tracker.phone
      options:
        zone: zone.school
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The tracked phone is not at school."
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



- [位于地理位置区域中](/home-assistant/conditions/zone.in_zone/)：测试一个或多个人或设备追踪器是否位于某个地理位置区域中。




- [地理区域（zone）未检测到有人占用](/home-assistant/conditions/zone.occupancy_is_not_detected/)：测试一个或多个地理区域是否无人。

---
title: 检测到移动
condition: motion.is_detected
domain: motion
description: 测试一个或多个移动传感器是否正在检测到移动。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - motion.is_not_detected
search: false
---

# 检测到移动

当检测到一个或多个移动传感器正在检测到移动时，**检测到移动**条件通过。在自动化中使用它来开启或关闭设备、运行安全检查，或在检测到移动时发送警报。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**检测到移动**。
5. 在**目标**下（参见[目标](#targets)），选择一个或多个移动实体、移动设备、一个区域、一个楼层或一个标签。
6. 如果你选择了多个目标，在**条件通过条件**下，选择**任意**或**全部**。
7. 在**至少持续**下，你可以设置一个或多个传感器必须持续检测到移动多长时间后条件才通过。保持为零，则传感器一开始检测到移动条件即通过。
8. 选择**保存**。

### 用户界面中的选项

- **`Condition passes if`**：当目标为多个移动传感器时，控制结果的组合方式。选择**任意**表示只要至少一个目标传感器正在检测到移动即通过，或选择**全部**表示只有所有传感器都在检测到移动时才通过。
- **`For at least`**：一个或多个传感器必须持续检测到移动多长时间后条件才通过。默认为 `0` 小时、`00` 分钟和 `00` 秒。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `motion.is_detected`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: motion.is_detected
  target:
    entity_id: binary_sensor.entrance_motion
  options:
    for: "00:05:00"
```

</details>

当实体 `binary_sensor.entrance_motion` 持续检测到移动 5 分钟时，此条件通过。

### YAML 中的选项

- **`behavior`**（`string`，可选，默认 `any`）：当目标为多个移动传感器时，控制结果的组合方式。接受 `all` 或 `any`。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：一个或多个移动传感器必须持续检测到移动多长时间后条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 motion sensor。

- **实体**：一个特定的 motion sensor，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 motion sensor。
- **区域**：某个房间或区域中的每个 motion sensor。
- **楼层**：某个楼层上的每个 motion sensor。
- **标签**：共享某个标签的每个 motion sensor。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 motion sensor。

### 多个目标时的行为

当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，**条件通过方式**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。
- **全部**：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。

## 了解更多

- 在自动化中使用**至少持续**选项时，请注意如果在该时间段内移动检测出现中断，自动化将不会运行。
- 例如，在大房间中，移动传感器可能无法检测到安静地坐在那里的人。如果你想确保检测到有人在场，请在一个区域中使用多个移动传感器，或将传感器与在场检测结合使用。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当你在书桌前时将办公室风扇设置为中速

当天气变热时，如果有人在办公室书桌前工作，此自动化会将办公室风扇设置为中速预设模式。

- **触发器**：温度超过阈值（25 ºC）
  - **目标**：办公室（按区域）
- **条件**：检测到移动
  - **目标**：办公室移动传感器
- **动作**：设置风扇预设模式（中速）
  - **目标**：办公室风扇

<details>
<summary>炎热且书桌有人时将办公室风扇设为中档的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Set the office fan to medium on warm days if motion is detected"
  triggers:
    - trigger: temperature.crossed_threshold
      target:
        area_id: office
      threshold:
        type: above
        value:
          active_choice: number
          number: 25
          unit_of_measurement: °C
  conditions:
    - condition: motion.is_detected
      target:
        entity_id: binary_sensor.movement_office
  actions:
    - action: fan.set_preset_mode
      target:
        entity_id: fan.office_fan
      data:
        preset_mode: medium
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



- [未检测到移动](/home-assistant/conditions/motion.is_not_detected/)：测试一个或多个移动传感器是否未检测到移动。

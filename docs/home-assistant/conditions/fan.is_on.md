---
title: 风扇已开启
condition: fan.is_on
domain: fan
description: 测试一个或多个风扇是否处于开启状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - fan.is_off
search: false
---

# 风扇已开启

**风扇已开启**条件适用于仅当风扇已经在运行时自动化才应继续的场景。可使用它来避免重复动作、在通风之后再执行其他操作，或根据房间是否已有空气流通来分支自动化。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **且如果** 部分，选择 **添加条件**。
4. 选择要检查的内容。在 **按目标** 下（参见 [目标](#targets)），选择要检查的风扇。你也可以选择区域、楼层、设备或标签。
5. 从该目标显示的条件中，选择 **风扇已开启**。
6. 在 **条件通过如果** 下（参见 [行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，设置风扇必须已开启多长时间。
8. 选择 **保存**。

### 界面中的选项

- **`Condition passes if`**（可选）：当指定多个风扇为目标时，控制是 **任意** 目标风扇必须开启，还是 **全部** 目标风扇必须开启。
- **`For at least`**（可选）：风扇必须已开启多长时间，条件才通过。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，将此条件称为 `fan.is_on`。基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: fan.is_on
  target:
    entity_id: fan.office
  options:
    behavior: any
    for: "00:15:00"
```

</details>

当 `fan.office` 已开启 15 分钟时，此条件通过。

### YAML 中的选项

- **`behavior`**（`string`，可选，默认 `any`）：当指定多个风扇为目标时，控制是 `any` 还是 `all` 目标风扇必须开启。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：风扇必须已开启多长时间，条件才通过。接受如 `00:05:00` 表示五分钟的时长字符串。有关所有可接受格式的列表，请参阅 [自动化与脚本中的时长](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 fan 实体。

- **实体**：一个特定的 fan 实体，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 fan 实体。
- **区域**：某个房间或区域中的每个 fan 实体。
- **楼层**：某个楼层上的每个 fan 实体。
- **标签**：共享某个标签的每个 fan 实体。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 fan 实体。

### 多个目标时的行为

当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，**条件通过方式**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。
- **全部**：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。

## 须知

- 处于 `unavailable` 或 `unknown` 状态的 Fans 会被跳过。使用 **Any** 时，只要其他目标 fans 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 fans 都匹配，条件才通过。如果所有目标 fans 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

- 要检查相反状态，请使用 [风扇已关闭](/home-assistant/conditions/fan.is_off/)。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当风扇运行时窗户打开则发送提醒

如果卧室风扇运行时窗户打开，你可能希望收到提醒，以便决定是否继续使用风扇。

- **触发器**：状态变化：窗户变为打开
- **条件**：风扇已开启
  - **目标**：卧室风扇
  - **条件通过如果**：任意
  - **至少持续**：00:00:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>窗户与风扇提醒的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Bedroom window opened while fan runs"
  triggers:
    - trigger: state
      entity_id: binary_sensor.bedroom_window
      to: "on"
  conditions:
    - condition: fan.is_on
      target:
        entity_id: fan.bedroom
      options:
        behavior: any
        for: "00:00:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The bedroom window is open and the fan is still running."
```

</details>

</details>

### 自动化：仅在办公室风扇已运行后才降下百叶窗

如果办公室已经热到风扇开启的程度，你可以在阳光变强时也降下百叶窗。

- **触发器**：状态变化
  - **实体**：太阳
  - **变为**：在地平线上方
- **条件**：风扇已开启
- **目标**：办公室风扇
- **条件通过如果**：任意
- **至少持续**：00:10:00
- **动作**：关闭窗帘

<details>
<summary>办公室遮阳例程的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Lower office blinds when fan is already running"
  triggers:
    - trigger: state
      entity_id: sun.sun
      to: above_horizon
  conditions:
    - condition: fan.is_on
      target:
        entity_id: fan.office
      options:
        behavior: any
        for: "00:10:00"
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.office_blinds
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



- [风扇已关闭](/home-assistant/conditions/fan.is_off/)：测试一个或多个风扇是否已关闭。

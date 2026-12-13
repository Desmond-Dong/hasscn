---
title: 阀门已关闭
condition: valve.is_closed
domain: valve
description: 测试一个或多个阀门是否已关闭。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - valve.is_open
search: false
---

# 阀门已关闭

当目标阀门（valve）实体 当前处于关闭状态时，**阀门已关闭**条件通过。

当你希望自动化（automation）仅在没有流体流经阀门时才继续执行，可以使用此条件。例如，创建一个自动化，在执行维护前确认主水阀已关闭；根据供水阀是否已关闭来控制泄漏响应动作；或在燃气阀关闭时阻止供暖系统点火。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择要检查的内容。在 **按目标** 下，选择阀门所在的区域（area），例如你的花园或设备间。你也可以选择楼层、设备、特定实体（entity）或标签，如 [目标](#targets) 中所述。
5. 在该目标显示的条件中，选择 **阀门已关闭**。
6. 在 **条件通过条件** 下，选择 **任意** 或 **全部**，以控制针对多个阀门时检查的行为，如 [行为](#behavior-with-multiple-targets) 中所述。
7. 在 **至少持续** 下，设置阀门必须已关闭多长时间条件才通过。保持为零则立即通过。
8. 选择 **保存**。

### UI 中的选项

- **`Condition passes if`**：当针对多个阀门时，控制结果的组合方式。选择 **任意** 表示只要至少一个目标阀门已关闭即通过，或选择 **全部** 表示仅当所有目标阀门都已关闭时才通过。
- **`For at least`**：阀门必须已关闭多长时间条件才通过。设置为零则立即通过。用于在执行动作前确认阀门已稳定关闭。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `valve.is_closed`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: valve.is_closed
  target:
    entity_id: valve.garden_irrigation
```

</details>

当 `valve.garden_irrigation` 当前处于关闭状态时，此条件通过。

### YAML 中的选项

- **`behavior`**（`string`，可选，默认 `any`）：当针对多个阀门时，控制结果的组合方式。 接受 `all` 或 `any`。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：阀门必须已关闭多长时间条件才通过。 接受时长字符串，例如 `00:00:30` 表示 30 秒。有关所有可接受格式的列表，请参阅 [自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 valve 实体。

- **实体**：一个特定的 valve 实体，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 valve 实体。
- **区域**：某个房间或区域中的每个 valve 实体。
- **楼层**：某个楼层上的每个 valve 实体。
- **标签**：共享某个标签的每个 valve 实体。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 valve 实体。

### 多个目标时的行为

当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，**条件通过方式**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。
- **全部**：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。

## 了解更多

- 处于过渡状态 **正在关闭** 的阀门不满足此条件。只有当阀门完全 **已关闭** 时，条件才会通过。你可以在 [阀门状态](/home-assistant/integrations/valve/#valve-states) 中查看可用状态。
- 报告位置的阀门（0 到 100%）仅当其位置恰好为 0 时才被视为已关闭。位置为 1% 的阀门被视为打开。

- 处于 `unavailable` 或 `unknown` 状态的 Valves 会被跳过。使用 **Any** 时，只要其他目标 valves 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 valves 都匹配，条件才通过。如果所有目标 valves 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

- 此条件适用于 Home Assistant 中的任何阀门实体，包括来自 MQTT、Z-Wave、Zigbee 和 ESPHome 等集成（integration）的水阀、燃气阀和空气阀。
- 当你需要确信阀门已稳定关闭时，请使用 **至少持续** 选项。例如，设置一个自动化，等待 10 秒后再发送"解除警报"通知，以避免阀门移动过程中短暂关闭造成的误报。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：泄漏警报后，确认主水阀已关闭再发送解除警报通知

一个安全自动化，在通知家中人员可以安全行动之前，先确认主供水阀已关闭。它避免了在水可能仍在流动时过早地给出安心保证。

- **触发器**：时间模式：每分钟
- **条件**：阀门已关闭
  - **目标**：`valve.main_water_supply`
  - **至少持续**：00:00:30
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>供水阀确认关闭后发送泄漏解除通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Send all-clear once main water valve is confirmed closed"
  triggers:
    - trigger: time_pattern
      minutes: "/1"
  conditions:
    - condition: valve.is_closed
      target:
        entity_id: valve.main_water_supply
      options:
        for: "00:00:30"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Water supply closed"
        message: >
          The main water supply valve has been confirmed closed for at least
          30 seconds. It is safe to inspect the leak and reopen when ready.
```

</details>

</details>

### 自动化：燃气阀关闭时阻止供暖系统启动

一个资源保护自动化，在燃气供应阀关闭时阻止锅炉启动。它避免了浪费的点火循环，并在没有燃气可用时保护锅炉免于干烧。

- **触发器**：状态改变
  - **实体**：锅炉开关
  - **变为**：开
- **条件**：阀门已关闭
  - **目标**：`valve.gas_supply`
- **动作**：关闭开关
  - **目标**：锅炉
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>燃气阀关闭时阻止锅炉启动的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Block boiler start when gas supply valve is closed"
  triggers:
    - trigger: state
      entity_id: switch.boiler
      to: "on"
  conditions:
    - condition: valve.is_closed
      target:
        entity_id: valve.gas_supply
  actions:
    - action: switch.turn_off
      target:
        entity_id: switch.boiler
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Boiler blocked"
        message: >
          The boiler tried to start but the gas supply valve is closed.
          Open the gas valve before restarting the heating system.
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



- [阀门已打开](/home-assistant/conditions/valve.is_open/)：测试一个或多个阀门是否处于打开状态。

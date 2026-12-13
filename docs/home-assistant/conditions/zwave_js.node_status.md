---
title: Z-Wave JS 节点状态
condition: zwave_js.node_status
domain: zwave_js
description: 测试一个或多个 Z-Wave JS 节点是否具有给定状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - zwave_js.config_parameter
  - zwave_js.value
search: false
---

# Z-Wave JS 节点状态

当所选的 Z-Wave 节点报告您选择的状态时，**Z-Wave JS 节点状态**条件通过。在自动化尝试与节点通信之前，可用它来检查节点是否可达。

Z-Wave 节点会报告四种状态之一。市电供电的节点通常为 `alive`（活跃），当控制器无法再与其通信时变为 `dead`（失效）。电池供电的节点大部分时间处于 `asleep`（休眠）状态，并在其签入时短暂变为 `awake`（唤醒）状态。

此条件在以下情况下很有用：

- 您想跳过对已变为 `dead` 的节点的操作，而不是让操作失败。
- 您只想在节点不可达时发送通知。
- 您只想在电池供电的节点处于 `awake` 状态时为其排队任务。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用 **Z-Wave JS 节点状态**：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 搜索 **Z-Wave JS 节点状态** 并选择它。
5. 在 **设备** 下（参见[选择节点](#selecting-nodes)），选择您要检查其节点的 Z-Wave 设备。
6. 在 **状态** 下，选择要测试的状态。
7. 在 **条件通过条件** 下（参见[多节点行为](#behavior-with-multiple-nodes)），选择多个节点应如何组合。默认为 **任意**。
8. 选择 **保存**。

### UI 中的选项

- **`Devices`**：要测试其节点的 Z-Wave 设备。选择一个或多个。
- **`Status`**：要测试的节点状态：

  - **Alive（活跃）**：控制器可以与该节点通信。
  - **Asleep（休眠）**：电池供电的节点正在休眠。
  - **Awake（唤醒）**：电池供电的节点短暂唤醒。
  - **Dead（失效）**：控制器无法与该节点通信。
- **`Condition passes if`**：当选择了多个节点时，控制结果如何组合：

  - **任意**：如果至少有一个节点具有该状态则通过（默认）。
  - **全部**：只有当所有节点都具有该状态时才通过。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `zwave_js.node_status`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: zwave_js.node_status
  options:
    device_id: 45d7d3230dbb7441473ec883dab294d4
    status: alive
```

</details>

当该设备背后的节点可达时，此条件通过。

要要求列出的每个节点都失效：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: zwave_js.node_status
  options:
    device_id:
      - 45d7d3230dbb7441473ec883dab294d4
      - 8f4219cfa57e23f6f669c4616c2205e2
    behavior: all
    status: dead
```

</details>

### YAML 中的选项

- **`device_id`**（`[string, list]`，必需）：要测试其节点的 Z-Wave 设备的一个或多个设备 ID。
- **`status`**（`string`，必需）：要测试的节点状态。为 `alive`、`asleep`、`awake` 或 `dead` 之一。
- **`behavior`**（`string`，可选，默认 `any`）：当选择了多个节点时，控制结果如何组合：

  - `any`（UI 中为 **任意**，默认）：如果至少有一个节点具有该状态则通过。
  - `all`（UI 中为 **全部**）：只有当所有节点都具有该状态时才通过。

## 选择节点

Z-Wave 节点在 Home Assistant 中表示为一个设备，因此此条件使用设备选择器而不是目标来选择节点。选择一个或多个 Z-Wave 设备，条件将测试每个设备背后的节点。

## 多节点行为

当您选择多个设备时，**条件通过条件**选项控制结果如何组合：

- **任意**（默认）：如果至少有一个节点具有该状态，条件通过。适用于诸如"此组中是否有任何节点不可达？"之类的问题。
- **全部**：只有当所有节点都具有该状态时，条件才通过。适用于"整个组是否已恢复在线？"之类的检查，这样在某个节点仍然失效时，自动化不会报告一切正常。

## 须知

- 如果所选设备中没有任何一个能解析为 Z-Wave 节点，无论选择哪种行为，条件都不会通过。
- 所选设备如果不再能解析为节点（例如配置条目已卸载或设备已被移除），则视为未解析，并导致 **全部** 失败。对于 **任意**，它只是被跳过。
- 重复选择同一个节点不会改变结果。节点在检查前会去重。
- 节点状态也会作为每个节点的诊断传感器公开，因此如果您愿意，可以使用标准的[状态条件](/home-assistant/conditions/state/)来检查该实体。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：仅在锁不可达时通知

每小时检查一次锁的节点，并仅在控制器无法与其通信时通知。

- **触发器**：时间模式，每小时
- **条件**：Z-Wave JS 节点状态
  - **设备**：前门锁
  - **状态**：Dead
- **动作**：发送通知消息

<details>
<summary>节点无法访问时通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify while the front door lock is unreachable"
  triggers:
    - trigger: time_pattern
      hours: "/1"
  conditions:
    - condition: zwave_js.node_status
      options:
        device_id: 45d7d3230dbb7441473ec883dab294d4
        status: dead
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The front door lock is not responding."
```

</details>

</details>

### 自动化：仅在电池节点唤醒时刷新

电池供电的节点仅在其唤醒时接受命令。此自动化在节点签入时刷新传感器的值。

- **触发器**：状态改变
  - **实体**：运动传感器节点状态传感器
  - **到**：Awake
- **条件**：Z-Wave JS 节点状态
  - **设备**：运动传感器
  - **状态**：Awake
- **动作**：刷新值
  - **目标**：运动传感器空气温度

<details>
<summary>节点唤醒时刷新的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Refresh the motion sensor while it is awake"
  triggers:
    - trigger: state
      entity_id: sensor.motion_sensor_node_status
      to: "awake"
  conditions:
    - condition: zwave_js.node_status
      options:
        device_id: 8f4219cfa57e23f6f669c4616c2205e2
        status: awake
  actions:
    - action: zwave_js.refresh_value
      target:
        entity_id: sensor.motion_sensor_air_temperature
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



- [Z-Wave JS 配置参数](/home-assistant/conditions/zwave_js.config_parameter/)：测试一个或多个 Z-Wave JS 节点上的配置参数是否具有给定值。




- [Z-Wave JS value](/home-assistant/conditions/zwave_js.value/)：测试一个或多个节点上的 Z-Wave 值是否等于给定值。

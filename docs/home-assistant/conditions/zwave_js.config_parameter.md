---
title: Z-Wave JS 配置参数
condition: zwave_js.config_parameter
domain: zwave_js
description: 测试一个或多个 Z-Wave JS 节点上的配置参数是否具有给定值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - zwave_js.value
  - zwave_js.node_status
search: false
---

# Z-Wave JS 配置参数

当所选 Z-Wave 节点上的配置参数具有您指定的值时，**Z-Wave JS 配置参数**条件通过。配置参数是设备自身的设置，例如 LED 指示灯模式或移动侦测灵敏度级别，其中大多数并未作为 Home Assistant 实体（entity）暴露出来。

此条件适用于以下情况：

- 您想根据没有对应实体的设备设置进行分支，例如蜂鸣器或 LED 模式。
- 您想在继续之前确认某个参数确实已应用。
- 您想检查打包在位掩码（bitmask）中的部分参数。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化（automation）中使用 **Z-Wave JS 配置参数**：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 搜索 **Z-Wave JS configuration parameter** 并选择它。
5. 在 **Devices** 下（参见[选择节点](#selecting-nodes)），选择您要检查其节点的 Z-Wave 设备。
6. 在 **Parameter** 下，输入参数编号。
7. 在 **Value** 下，输入要比较的值。
8. 可选地设置 **Bitmask** 和 **Endpoint**。
9. 在 **Condition passes if** 下（参见[多节点时的行为](#behavior-with-multiple-nodes)），选择多个节点应如何组合。默认值为 **Any**。
10. 选择 **Save**。

### 用户界面中的选项

- **`Devices`**：要测试其节点的 Z-Wave 设备。选择一个或多个。
- **`Parameter`**：配置参数的编号。
- **`Value`**：要比较的值，可以是原始值或其状态标签。
- **`Bitmask`**：部分参数的位掩码，以数字或十六进制字符串（如 `0x1`）表示，适用于参数被拆分为多个部分的情况。
- **`Endpoint`**：参数的端点。默认值为 `0`。
- **`Condition passes if`**：当选择了多个节点时，控制结果如何组合：

  - **Any**：只要至少有一个节点匹配即通过（默认）。
  - **All**：只有当所有节点都匹配时才通过。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `zwave_js.config_parameter`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: zwave_js.config_parameter
  options:
    device_id: 45d7d3230dbb7441473ec883dab294d4
    parameter: 3
    value: 255
```

</details>

当该节点上的参数 3 为 `255` 时，此条件通过。

暴露命名值的参数可以按标签而不是按数字进行比较，部分参数则通过位掩码选择：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: zwave_js.config_parameter
  options:
    device_id: 45d7d3230dbb7441473ec883dab294d4
    parameter: 3
    value: "Enable Beeper"
```

</details>

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: zwave_js.config_parameter
  options:
    device_id: 8f4219cfa57e23f6f669c4616c2205e2
    parameter: 101
    bitmask: "0x1"
    value: 1
```

</details>

### YAML 中的选项

- **`device_id`**（`[string, list]`，必需）：要测试其节点的 Z-Wave 设备的一个或多个设备 ID。
- **`parameter`**（`integer`，必需）：配置参数的编号。
- **`value`**（`[string, integer, boolean, float]`，必需）：要比较的值，可以是原始值或其状态标签。
- **`bitmask`**（`[string, integer]`，可选）：部分参数的位掩码，以数字或十六进制字符串（如 `0x1`）表示，适用于参数被拆分为多个部分的情况。
- **`endpoint`**（`integer`，可选，默认 `0`）：参数的端点。
- **`behavior`**（`string`，可选，默认 `any`）：当选择了多个节点时，控制结果如何组合：

  - `any`（用户界面中的 **Any**，默认）：只要至少有一个节点匹配即通过。
  - `all`（用户界面中的 **All**）：只有当所有节点都匹配时才通过。

## 选择节点

Z-Wave 节点在 Home Assistant 中表示为一个设备（device），因此此条件使用设备选择器而不是目标（target）来选择节点。选择一个或多个 Z-Wave 设备，条件将测试每个设备背后的节点。

## 多节点时的行为

当您选择多个设备时，**Condition passes if** 选项控制结果如何组合：

- **Any**（默认）：只要至少有一个节点的参数匹配，条件即通过。
- **All**：只有当所有节点的参数都匹配时，条件才通过。

## 须知

- 参数编号、其允许的值以及任何位掩码都是特定于设备的。请在设备手册中或 [Z-Wave JS Config DB](https://devices.zwave-js.io/) 上查找。
- 具有命名值的参数既可以按其原始数字比较，也可以按其标签比较，例如 `1` 或 `"Enable"`。以字符串形式书写的原始值（如 `"1"`）同样可以匹配。
- 如果所有选定节点都没有该参数，则条件在保存时会被拒绝，因此参数编号中的拼写错误会立即显现，而不是默默地永远不通过。
- 拥有该参数但值不同的节点只是不匹配。
- 当所有选定设备都无法解析为 Z-Wave 节点时，条件不会通过。无法再解析的设备被视为未解析，并会导致 **All** 失败。
- 要更改参数而不是测试它，请使用 [`zwave_js.set_config_parameter`](/home-assistant/integrations/zwave_js/#action-zwave_jsset_config_parameter) 动作（action）。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：仅在门锁蜂鸣器开启时运行夜间例程

- **触发器（trigger）**：时间：23:00
- **条件（condition）**：Z-Wave JS configuration parameter
  - **Devices**：前门锁
  - **Parameter**：3
  - **Value**：Enable Beeper
- **动作（action）**：发送通知消息

<details>
<summary>检查配置参数的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Warn at night while the lock beeper is enabled"
  triggers:
    - trigger: time
      at: "23:00:00"
  conditions:
    - condition: zwave_js.config_parameter
      options:
        device_id: 45d7d3230dbb7441473ec883dab294d4
        parameter: 3
        value: "Enable Beeper"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The front door lock will beep tonight."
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



- [Z-Wave JS value](/home-assistant/conditions/zwave_js.value/)：测试一个或多个节点上的 Z-Wave 值是否等于给定值。




- [Z-Wave JS 节点状态](/home-assistant/conditions/zwave_js.node_status/)：测试一个或多个 Z-Wave JS 节点是否具有给定状态。

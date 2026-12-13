---
title: Z-Wave JS 值更新
trigger: zwave_js.value_updated
domain: zwave_js
description: 当 Z-Wave 值更新时触发，包括未作为 Home Assistant 实体暴露的值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - zwave_js.event
  - state
search: false
---

# Z-Wave JS 值更新

当节点上的 Z-Wave 值发生变化时，**Z-Wave JS 值更新**触发器就会触发。使用它来响应 Home Assistant 未作为常规实体状态暴露的值变化，或直接监视特定的命令类（Command Class）值。

此触发器在以下情况下非常有用：

- 您想对未由 Home Assistant 实体表示的 Z-Wave 值执行操作。
- 设备发送值更新但未改变实体状态，例如，当设备不遵循 Z-Wave 规范时。
- 您需要按特定的命令类、属性、属性键或端点进行筛选。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用 **Z-Wave JS 值更新**：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当…时** 部分，选择 **添加触发器**。
4. 搜索 **Z-Wave JS 值更新** 并选择它。
5. 在 **设备**、**实体** 或两者下选择要监视的节点。
6. 在 **命令类** 下，选择该值的命令类，并在 **属性** 下输入其属性。
7. 可选地设置 **属性键** 和 **端点**，以进一步缩小所指的值范围。
8. 可选地设置 **从** 和 **到**，以便仅在特定的先前值或新值时触发。
9. 选择 **保存**。

### UI 中的选项

- **`Devices`**：要监视其值的 Z-Wave 设备。
- **`Entities`**：应监视其设备的实体。
- **`Command class`**：要监视的 Z-Wave 值的命令类。
- **`Property`**：要监视的 Z-Wave 值的属性。
- **`Property key`**：Z-Wave 值的属性键（如果该值具有属性键）。
- **`Endpoint`**：Z-Wave 值的端点。
- **`From`**：一个先前值，或先前值的列表。当先前值与其中任意一个匹配时，触发器触发。
- **`To`**：一个新值，或新值的列表。当新值与其中任意一个匹配时，触发器触发。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，此触发器写作 `zwave_js.value_updated`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: zwave_js.value_updated
  entity_id: lock.front_lock
  command_class: 98
  property: "latchStatus"
  to: "opened"
```

</details>

当前锁的 Door Lock 命令类的 `latchStatus` 值变为 `opened` 时，此触发器就会触发。

### YAML 中的选项

`device_id` 或 `entity_id` 中至少需要一个。需要 `command_class` 和 `property` 字段来标识要监视的 Z-Wave 值。

- **`trigger`**（`string`，必需）：触发器类型。对于此触发器，使用 `zwave_js.value_updated`。
- **`device_id`**（`[string, list]`，可选）：要监视的 Z-Wave 设备的一个或多个设备 ID。必须设置 `device_id` 或 `entity_id` 中的至少一个。
- **`entity_id`**（`[string, list]`，可选）：应监视其设备的一个或多个实体 ID。必须设置 `device_id` 或 `entity_id` 中的至少一个。
- **`command_class`**（`integer`，必需）：要监视的 Z-Wave 值的命令类的数字 ID。
- **`property`**（`[string, integer]`，必需）：要监视的 Z-Wave 值的属性。
- **`property_key`**（`[string, integer]`，可选）：要监视的 Z-Wave 值的属性键。
- **`endpoint`**（`integer`，可选）：要监视的 Z-Wave 值的端点。
- **`from`**（`[string, integer, list]`，可选）：用于匹配的一个先前值或先前值列表。当先前值与列表中的任意值匹配时，触发器触发。
- **`to`**（`[string, integer, list]`，可选）：用于匹配的一个新值或新值列表。当新值与列表中的任意值匹配时，触发器触发。

## 了解更多

- 属性名称、属性键和命令类 ID 来自 Z-Wave JS。有关可用值，请参阅 [Z-Wave JS 文档](https://zwave-js.github.io/node-zwave-js/#/api/valueid)。
- 当 `from` 或 `to` 是列表时，如果值与列表中的任意项匹配，触发器就会触发。
- **设备** 或 **实体** 中至少需要一个，并且实体会被解析为其背后的节点。

### 可用的触发器数据

除了[标准自动化触发器数据](/home-assistant/docs/automation/trigger-data/#properties-of-all-triggers)之外，此触发器还暴露以下模板变量：

- `trigger.device_id`：设备注册表中设备的设备 ID。
- `trigger.node_id`：Z-Wave 节点 ID。
- `trigger.command_class`：命令类 ID。
- `trigger.command_class_name`：命令类名称。
- `trigger.property`：Z-Wave 值的属性。
- `trigger.property_name`：Z-Wave 值的属性名称。
- `trigger.property_key`：Z-Wave 值的属性键。
- `trigger.property_key_name`：Z-Wave 值的属性键名称。
- `trigger.endpoint`：Z-Wave 值的端点。
- `trigger.previous_value`：先前值（尽可能转换为状态名称）。
- `trigger.previous_value_raw`：原始先前值。
- `trigger.current_value`：当前值（尽可能转换为状态名称）。
- `trigger.current_value_raw`：原始当前值。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当继电器报告值更新时刷新相关开关

某些设备会报告值更新而没有相应的状态变化。当入墙式双继电器开关报告 `currentValue` 更新时，此自动化会刷新相关开关。

- **触发器**：Z-Wave JS 值更新
  - **实体**：`switch.in_wall_dual_relay_switch`
  - **命令类**：`37`（Switch Binary）
  - **属性**：`currentValue`
- **动作**：刷新值
  - **目标**：相关开关

<details>
<summary>刷新相关开关的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Refresh related switches on value update"
  triggers:
    - trigger: zwave_js.value_updated
      entity_id: switch.in_wall_dual_relay_switch
      command_class: 37
      property: "currentValue"
  actions:
    - action: zwave_js.refresh_value
      data:
        entity_id:
          - switch.in_wall_dual_relay_switch_2
          - switch.in_wall_dual_relay_switch_3
```

</details>

</details>

### 自动化：当门锁锁舌打开时做出响应

当所列锁之一的 `latchStatus` 值从 `closed` 或 `jammed` 变为 `opened` 时，此自动化就会触发。

- **触发器**：Z-Wave JS 值更新
  - **设备**：Garage Door Lock
  - **实体**：`lock.front_lock`、`lock.back_door`
  - **命令类**：`98`（Door Lock）
  - **属性**：`latchStatus`
  - **从**：`closed`、`jammed`
  - **到**：`opened`
- **动作**：发送通知消息

<details>
<summary>响应锁舌打开的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when a lock latch opens"
  triggers:
    - trigger: zwave_js.value_updated
      device_id: 45d7d3230dbb7441473ec883dab294d4
      entity_id:
        - lock.front_lock
        - lock.back_door
      command_class: 98
      property: "latchStatus"
      property_key: null
      endpoint: 0
      from:
        - "closed"
        - "jammed"
      to: "opened"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "A lock latch was opened."
```

</details>

</details>

## 仍然没有解决？

要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 **未触发** 的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖，说明你正在使用的触发器以及期望发生的情况，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。
:::







## 相关触发器

探索相关触发器：



- [收到 Z-Wave JS 事件](/home-assistant/triggers/zwave_js.event/)：在 Z-Wave JS 控制器、驱动或节点事件上触发，包括 Home Assistant 不会自动处理的事件。




- [状态已更改](/home-assistant/triggers/state/)：当状态或某个属性发生更改时触发。

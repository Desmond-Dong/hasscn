---
title: 收到 Z-Wave JS 事件
trigger: zwave_js.event
domain: zwave_js
description: 在 Z-Wave JS 控制器、驱动或节点事件上触发，包括 Home Assistant 不会自动处理的事件。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - zwave_js.value_updated
  - event
search: false
---

# 收到 Z-Wave JS 事件

**收到 Z-Wave JS 事件**触发器会在 Z-Wave JS 控制器、驱动或节点事件上触发。使用它可以对 Z-Wave JS 层报告、但 Home Assistant 不会作为常规状态变化呈现的事件做出反应。

此触发器适用于以下场景：

- 您想对控制器或驱动生命周期事件做出反应，例如包含（inclusion）或访谈（interview）进度。
- 您想对未作为实体状态公开的节点事件做出反应。
- 您需要按名称（以及可选地按事件数据）匹配特定事件。

系统会根据所有已知事件类型进行严格校验。如果您遇到不支持的事件类型，请在 [`home-assistant/core`](https://github.com/home-assistant/core/issues) 仓库中提交 GitHub issue。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用**收到 Z-Wave JS 事件**：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当…时**部分，选择**添加触发器**。
4. 搜索**收到 Z-Wave JS 事件**并选择它。
5. 在**事件来源**下，选择您要监听的是**控制器**、**驱动**还是**节点**事件。
6. 将触发器指向应发出事件的对象：
   - 对于**节点**事件，选择**设备**、**实体**或两者。
   - 对于**控制器**或**驱动**事件，改为选择一个**配置条目**，并将设备和实体留空。
7. 在**事件**下，输入事件名称，例如 `interview failed`。
8. 可选地设置**事件数据**以匹配特定字段，如果您只想匹配嵌套映射的子集，请开启**部分字典匹配**。
9. 选择**保存**。

### 界面中的选项

- **`Event source`**：发出事件的层：

  - **控制器**：来自 Z-Wave 控制器的事件，例如包含进度。
  - **驱动**：来自 Z-Wave JS 驱动本身的事件。
  - **节点**：来自特定节点的事件。
- **`Config entry`**：要监听的 Z-Wave 配置条目。用于**控制器**和**驱动**事件，而不是设备和实体。
- **`Devices`**：要监听其节点事件的 Z-Wave 设备。用于**节点**事件。
- **`Entities`**：要监听其所属设备的实体。用于**节点**事件。
- **`Event`**：要匹配的事件名称，例如 `value notification`。
- **`Event data`**：要匹配的事件数据。只有当事件数据匹配时触发器才会触发。
- **`Partial dictionary match`**：仅匹配嵌套映射中列出的键，而不是整个映射。默认关闭。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，此触发器写作 `zwave_js.event`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: zwave_js.event
  device_id: 45d7d3230dbb7441473ec883dab294d4
  event_source: node
  event: "interview failed"
```

</details>

当目标设备报告 `interview failed` 事件时，此触发器会触发。

### YAML 中的选项

对于 `node` 事件，必须至少设置 `device_id` 或 `entity_id` 之一。对于 `controller` 和 `driver` 事件，则必须设置 `config_entry_id`。

- **`trigger`**（`string`，必需）：触发器类型。对于此触发器，使用 `zwave_js.event`。
- **`event_source`**（`string`，必需）：事件来源。为 `node`、`controller` 或 `driver` 之一。
- **`event`**（`string`，必需）：事件名称。可用事件请参阅 [Z-Wave JS 文档](https://zwave-js.github.io/node-zwave-js/#/)。
- **`device_id`**（`[string, list]`，可选）：要监听的 Z-Wave 设备的一个或多个设备 ID。当未设置 `entity_id` 时，`node` 事件必需。
- **`entity_id`**（`[string, list]`，可选）：要监听其所属设备的一个或多个实体 ID。当未设置 `device_id` 时，`node` 事件必需。
- **`config_entry_id`**（`string`，可选）：Z-Wave 网络的配置条目 ID。`controller` 和 `driver` 事件必需。
- **`event_data`**（`map`，可选）：必须匹配才能触发触发器的事件数据字段映射。
- **`partial_dict_match`**（`boolean`，可选，默认 `false`）：当为 `true` 时，只需匹配 `event_data` 中列出的字段。实际事件中的其他字段将被忽略。

## 了解更多

- 事件名称和事件数据的结构来自 Z-Wave JS。可用字段的集合取决于具体事件。
- 当事件包含嵌套字段（例如 `event_data` 内的 `args` 映射）时，如果您只想匹配这些字段的子集，请使用 `partial_dict_match: true`。
- 节点事件需要至少一个设备或实体。控制器和驱动事件则不能有，而是使用配置条目。

### 可用的触发器数据

除了[标准自动化触发器数据](/home-assistant/docs/automation/trigger-data/#properties-of-all-triggers)之外，此触发器还公开以下模板变量：

- `trigger.device_id`：设备注册表中该设备的设备 ID。仅对 `node` 事件提供。
- `trigger.node_id`：Z-Wave 节点 ID。仅对 `node` 事件提供。
- `trigger.event_source`：事件来源（`node`、`controller` 或 `driver`）。
- `trigger.event`：事件名称。
- `trigger.event_data`：事件中包含的任何数据。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：节点访谈失败时通知

当列出的设备之一报告 `interview failed` 事件、且失败为最终失败时，此自动化会触发。

- **触发器**：收到 Z-Wave JS 事件
  - **设备**：车库门锁
  - **实体**：`lock.front_lock`、`lock.back_door`
  - **事件来源**：`node`
  - **事件**：`interview failed`
  - **事件数据**：`args.isFinal: true`，并启用**部分字典匹配**
- **动作**：发送通知消息

<details>
<summary>最终面试失败通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify on Z-Wave interview failure"
  triggers:
    - trigger: zwave_js.event
      device_id: 45d7d3230dbb7441473ec883dab294d4
      entity_id:
        - lock.front_lock
        - lock.back_door
      event_source: node
      event: "interview failed"
      event_data:
        args:
          isFinal: true
      partial_dict_match: true
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "A Z-Wave node failed its interview."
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



- [Z-Wave JS 值更新](/home-assistant/triggers/zwave_js.value_updated/)：当 Z-Wave 值更新时触发，包括未作为 Home Assistant 实体暴露的值。




- [收到手动事件](/home-assistant/triggers/event/)：当 Home Assistant 事件总线上触发某个事件时触发。

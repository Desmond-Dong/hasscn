---
title: Counter
ha_release: 0.53
ha_domain: counter
ha_integration_type: helper
ha_category:
  - Store a value
ha_quality_scale: internal
ha_codeowners:
  - '@fabaff'
description: 如何将计数器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**计数器** 集成 可让你跟踪某件事在 Home Assistant 中发生了多少次。
当你需要统计一段时间内的事件次数时，例如门打开了多少次、发送了多少条提醒，或某个例程运行了多少次，就可以使用它。

## 配置

配置计数器 辅助元素 的首选方式是通过用户界面。
要添加一个计数器，请转到 [![Open **Settings** > **Devices & services** > **Helpers** in your Home Assistant instance.](https://my.home-assistant.io/badges/helpers.svg)](https://my.home-assistant.io/redirect/helpers/) 并选择 **创建辅助元素**。
然后选择 **[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=counter)**。

要从用户界面添加辅助元素，你的 `configuration.yaml` 文件中必须包含 `default_config:`。
除非你将其删除，否则它默认已包含在内。
如果你删除了 `default_config:`，请先在 `configuration.yaml` 文件中添加 `counter:`。

计数器也可以在 `configuration.yaml` 中配置：

```yaml
# Example configuration.yaml entry
counter:
  my_custom_counter:
    initial: 30
    step: 1
```

```yaml
"[alias]":
  description: 计数器的别名。允许有多个条目。用户应将 `alias` 替换为他们的实际值。
  required: true
  type: map
  keys:
    name:
      description: 计数器的友好名称。
      required: false
      type: string
    initial:
      description: Home Assistant 启动时或计数器重置时的初始值。
      required: false
      type: integer
      default: 0
    restore:
      description: 尝试在 Home Assistant 启动时恢复最后已知的值。
      required: false
      type: boolean
      default: true
    step:
      description: 计数器的增量/步进值。
      required: false
      type: integer
      default: 1
    minimum:
      description: 计数器将具有的最小值。
      required: false
      type: integer
    maximum:
      description: 计数器将具有的最大值。
      required: false
      type: integer
    icon:
      description: 计数器显示的图标。
      required: false
      type: icon
```

从 [Material Design Icons](https://pictogrammers.com/library/mdi/) 中选择一个图标，并加上 `mdi:` 前缀。
例如 `mdi:car`、`mdi:ambulance` 或 `mdi:motorbike`。

### 恢复状态

只要 `restore` 设置为 `true`（这是默认值），此集成就会在 Home Assistant 启动时恢复先前的计数器值。
要禁用此行为，请将 `restore` 设置为 `false`。

如果 `restore` 设置为 `true`，`initial` 值仅在找不到先前状态或计数器被重置时使用。

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/)以查看来自其他集成的触发器。

## 条件列表

此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅[条件参考](/home-assistant/conditions/)。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 计数器自动化示例

如果你在自动化中使用计数器 辅助元素，请先单独创建该辅助元素，然后再使用这些示例。
以下是几种将计数器触发器、条件和动作结合使用的方法。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当计数器达到上限时发送提醒

如果你创建了一个计数器辅助元素来跟踪遗漏的家务，可以在它达到最大值时立即发送提醒，然后将其重置以备下一个周期。

- **触发器**：计数器达到最大值
  - **目标**：家务提醒计数器
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)
- **动作**：计数器：重置计数器
  - **目标**：家务提醒计数器

<details>
<summary>最大提醒计数器的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when the chore counter reaches its limit"
  triggers:
    - trigger: counter.maximum_reached
      target:
        entity_id: counter.chore_reminders
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The chore reminder counter reached its limit."
    - action: counter.reset
      target:
        entity_id: counter.chore_reminders
```

</details>

</details>

### 自动化：达到每日目标后停止计数

如果你使用计数器辅助元素来跟踪短暂的锻炼休息，可以在计数器达到每日目标后停止递增它。

- **触发器**：状态变化
  - **实体**：锻炼休息完成辅助元素
- **条件**：计数器值
  - **目标**：锻炼休息计数器
  - **阈值类型**：低于 5
- **动作**：计数器：递增计数器
  - **目标**：锻炼休息计数器

<details>
<summary>为每日计数器设置上限的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Count exercise breaks until the daily target is met"
  triggers:
    - trigger: state
      entity_id: input_button.exercise_break_done
  conditions:
    - condition: counter.is_value
      target:
        entity_id: counter.exercise_breaks
      options:
        threshold:
          type: below
          value:
            number: 5
  actions:
    - action: counter.increment
      target:
        entity_id: counter.exercise_breaks
```

</details>

</details>

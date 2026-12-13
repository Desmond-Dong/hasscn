---
title: 灯已关闭
trigger: light.turned_off
domain: light
description: 在一个或多个灯关闭时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - light.turned_on
  - light.brightness_changed
search: false
---

# 灯已关闭

**灯已关闭**触发器在灯实体关闭后触发。当灯变暗的那一刻启动自动化，无论是有人拨动了物理开关、在用户界面中按下了按钮，还是调用了动作。

当您针对多个灯时，触发器的**行为**选项控制其何时触发。您可以让它第一次有任何目标灯关闭时触发、最后一盏目标灯关闭时触发，或者每次任何一盏灯关闭时都触发。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**灯已关闭**。
5. 在**目标**下，选择要监视的对象：
    - 要监视特定的灯，请选择该实体。
    - 要监视房间中的所有灯，请选择一个区域。
    - 要监视楼层上的所有灯，请选择一个楼层。
    - 要监视共享标签的灯，请选择一个标签。
6. 在**触发时机**下，选择**每个**、**第一个**或**全部**。
7. 在**至少持续**下，设置灯必须保持关闭多长时间后触发器才作出反应。保持为零则立即反应。
8. 选择**保存**。

### 用户界面中的选项

- **`Trigger when`**（可选）：当针对多个灯时，控制触发器何时触发。选择**每个**可在任何目标灯每次关闭时触发，选择**第一个**仅在开启的灯组中第一盏关闭时触发，或选择**全部**仅在所有目标灯都关闭后触发。
- **`For at least`**（可选）：灯必须保持关闭多长时间后触发器才作出反应。默认为零，即立即反应。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，此触发器写作 `light.turned_off`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: light.turned_off
  target:
    entity_id: light.kitchen
```

</details>

每当 `light.kitchen` 从开启变为关闭时都会触发。

### YAML 中的选项

- **`behavior`**（`string`，可选，默认 `each`）：当针对多个灯时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：灯必须保持关闭多长时间后触发器才作出反应。 接受时长值，例如 `00:00:10` 表示 10 秒。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-trigger"></a>

## 触发器的目标

此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 light 实体。

- **实体**：一个特定的 light 实体，例如 `{{ target_example }}`。
- **设备**：属于某个设备的所有 light 实体。
- **区域**：某个房间或区域中的所有 light 实体。
- **楼层**：某个楼层上的所有 light 实体。
- **标签**：共享某个标签的所有 light 实体。

您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中一些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 light 实体。

### 触发器变量

当触发器响应时，`trigger` 变量会标识使其响应的实体。当目标包含多个实体（例如设备、区域、楼层或标签）时，这非常有用。

以下触发器专用变量可用：

- `trigger.entity_id`：使触发器响应的实体的实体 ID。
- `trigger.from_state`：该实体的上一个状态对象。
- `trigger.to_state`：该实体的新状态对象。
- `trigger.for`：表示触发条件被满足时长的 Timedelta 对象（如适用）。

例如，在动作中使用 `{{ trigger.to_state.name }}`，以便在通知中包含使触发器响应的实体的名称。

`trigger` 变量描述的是使触发器响应的那个实体。它并不包含目标中的所有实体。

## 了解更多

- 触发器仅在灯从已知的有效状态转换时触发。从不可用（`unavailable`）或未知状态（`unknown`）转换为关闭不算在内。
- 要对相反的转换作出反应，请使用[灯已开启](/home-assistant/triggers/light.turned_on/)。
- 将此触发器与 `all` 行为配合使用，可在区域中所有灯都关闭时运行某些操作，例如当客厅所有灯都关闭时关闭电视。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：夜间最后一盏灯关闭时布防警报

当深夜家中最后一盏灯关闭时，自动布防警报。这是在不忘记安全的前提下省去手动操作的好方法。

- **触发器**：灯已关闭
- **目标**：所有灯（按标签）
- **触发时机**：全部
- **条件**：时间在 22:30 之后
- **动作**：离家模式布防警报

<details>
<summary>关闭最后一盏灯时布防的自动化的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Arm alarm when last light off"
  triggers:
    - trigger: light.turned_off
      target:
        label_id: all_lights
      options:
        behavior: all
  conditions:
    - condition: time
      after: "22:30:00"
  actions:
    - action: alarm_control_panel.alarm_arm_away
      target:
        entity_id: alarm_control_panel.home
```

</details>

</details>

### 自动化：客厅变暗时关闭媒体播放器

当客厅所有灯都关闭时，停止客厅音箱上正在播放的内容。既省电又安静。

- **触发器**：灯已关闭
- **目标**：客厅区域
- **触发时机**：全部
- **动作**：关闭媒体播放器
  - **目标**：客厅音箱

<details>
<summary>房间变暗时自动暂停媒体的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Stop media when living room dark"
  triggers:
    - trigger: light.turned_off
      target:
        area_id: living_room
      options:
        behavior: all
  actions:
    - action: media_player.turn_off
      target:
        entity_id: media_player.living_room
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



- [灯已打开](/home-assistant/triggers/light.turned_on/)：在一个或多个灯打开时触发。




- [灯光亮度变化](/home-assistant/triggers/light.brightness_changed/)：当一个或多个灯的亮度发生变化时触发。

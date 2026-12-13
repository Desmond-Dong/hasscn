---
title: 灯已打开
trigger: light.turned_on
domain: light
description: 在一个或多个灯打开时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - light.turned_off
  - light.brightness_changed
search: false
---

# 灯已打开

**灯已打开**（Light turned on）触发器在灯实体打开后触发。您可以用它在灯亮起的瞬间启动自动化，无论是有人按下了物理开关、在用户界面中按下了按钮，还是在另一个自动化中调用了动作。

当您以多个灯为目标时，触发器的**行为**（behavior）选项控制其何时触发。您可以让它第一次有目标灯打开时触发、最后一个目标灯打开时触发，或者每次任何一个灯打开时都触发。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**（When）部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**灯已打开**。
5. 在**目标**（Targets）下，选择要监视的对象：
    - 要监视特定的灯，请选择该实体。
    - 要监视房间中的所有灯，请选择一个区域。
    - 要监视楼层上的所有灯，请选择一个楼层。
    - 要监视共享标签的灯，请选择一个标签。
6. 在**触发时机**（Trigger when）下，选择**每个**（Each）、**第一个**（First）或**全部**（All），以控制以多个灯为目标时触发器的行为。
7. 在**至少持续**（For at least）下，设置灯必须保持打开多长时间后触发器才作出反应。保持为零则立即作出反应。
8. 选择**保存**。

### 用户界面中的选项

- **`Trigger when`**（可选）：当以多个灯为目标时，控制触发器何时触发。选择**每个**（Each）表示每次任何一个目标灯打开时都触发，**第一个**（First）表示仅当一组关闭的灯中第一个打开时触发，或**全部**（All）表示仅在所有目标灯都打开后触发。
- **`For at least`**（可选）：灯必须保持打开多长时间后触发器才作出反应。默认为零，即立即作出反应。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，此触发器写作 `light.turned_on`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: light.turned_on
  target:
    entity_id: light.kitchen
```

</details>

每当 `light.kitchen` 从关闭变为打开时，都会触发。

### YAML 中的选项

- **`behavior`**（`string`，可选，默认 `each`）：当以多个灯为目标时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：灯必须保持打开多长时间后触发器才作出反应。 接受时长值，例如 `00:00:10` 表示 10 秒。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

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

## 谨记

- 触发器仅在灯从已知的有效状态发生转变时触发。如果灯从不可用（`unavailable`）或未知状态（`unknown`）恢复，触发器不会因该恢复而触发。
- 将此触发器与[灯已关闭](/home-assistant/conditions/light.is_off/)搭配使用，以确保自动化仅在预期目标之前处于关闭状态时才运行。
- 要对相反的转变作出反应，请使用[灯已关闭](/home-assistant/triggers/light.turned_off/)。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：夜间走廊灯亮起时发送通知

当日落后走廊灯打开时，发送手机通知，让您知道有人在家中走动。

- **触发器**：灯已打开
  - **目标**：走廊灯
  - **触发时机**：每个
- **条件**：太阳位于地平线以下
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>夜间走廊通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify on hallway light at night"
  triggers:
    - trigger: light.turned_on
      target:
        entity_id: light.hallway
      options:
        behavior: each
  conditions:
    - condition: sun
      after: sunset
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Hallway light just turned on."
```

</details>

</details>

### 自动化：早晨楼下任何灯亮起时播放欢迎音乐

当早晨楼下第一盏灯打开时，开始播放轻柔的播放列表，让您走进一个充满活力的房间。

- **触发器**：灯已打开
- **目标**：楼下区域
- **触发时机**：第一个
- **条件**：时间在 06:00 到 10:00 之间
- **动作**：播放指定媒体
  - **目标**：厨房媒体播放器
  - **媒体内容 ID**：`spotify:playlist:37i9dQZF1DXdwmD5Q7Gxah`
  - **媒体内容类型**：`music`

<details>
<summary>早晨欢迎播放列表的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Welcome music on first downstairs light"
  triggers:
    - trigger: light.turned_on
      target:
        area_id: downstairs
      options:
        behavior: first
  conditions:
    - condition: time
      after: "06:00:00"
      before: "10:00:00"
  actions:
    - action: media_player.play_media
      target:
        entity_id: media_player.kitchen
      data:
        media_content_id: "spotify:playlist:37i9dQZF1DXdwmD5Q7Gxah"
        media_content_type: music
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



- [灯已关闭](/home-assistant/triggers/light.turned_off/)：在一个或多个灯关闭时触发。




- [灯光亮度变化](/home-assistant/triggers/light.brightness_changed/)：当一个或多个灯的亮度发生变化时触发。

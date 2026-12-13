---
title: 媒体播放器音量
condition: media_player.is_volume
domain: media_player
description: 测试一个或多个媒体播放器的音量。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - media_player.is_muted
  - media_player.is_playing
search: false
---

# 媒体播放器音量

当媒体播放器的音量符合您定义的阈值规则时，**媒体播放器音量**条件通过。当自动化（automation）只应在音量高于、低于、处于某个范围内或超出某个范围时才继续执行时，可以使用它。

使用**媒体播放器音量**来保护安静时段，只在房间已经足够吵闹时才允许执行某个例程，或者根据当前的收听音量进行分支处理。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用**媒体播放器音量**：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择您要检查的内容。在**按目标**下（参见[目标](#targets)），选择您要评估的媒体播放器。您也可以选择区域（area）、楼层、设备或标签。
5. 在该目标显示的条件中，选择**媒体播放器音量**。
6. 在**阈值**下，设置条件应检查的音量级别或范围。
7. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择多个目标媒体播放器应如何表现。默认为**任意**。
8. 在**至少持续**下，输入音量必须满足阈值多长时间后条件才通过。默认为 `0`。
9. 选择**保存**。

### 用户界面中的选项

- **`Threshold`**：条件检查的音量级别或范围。您可以使用 0 到 100 的固定百分比，也可以使用以 `%` 为单位的 `input_number`、`number` 或 `sensor` 实体（entity）。
- **`Condition passes if`**：当目标为多个媒体播放器时，控制结果如何组合：

  - **任意**：只要至少一个目标媒体播放器满足阈值即通过（默认）。
  - **全部**：只有当所有目标媒体播放器都满足阈值时才通过。
- **`For at least`**：音量必须满足阈值多长时间后条件才通过。默认为 `0`（立即通过）。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `media_player.is_volume`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: media_player.is_volume
  target:
    entity_id: media_player.living_room_receiver
  options:
    threshold:
      type: below
      value:
        number: 35
```

</details>

当接收机音量低于 35% 时，此条件通过。

要使用您单独创建的 辅助元素 作为动态阈值：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: media_player.is_volume
  target:
    entity_id: media_player.living_room_receiver
  options:
    threshold:
      type: below
      value:
        entity: input_number.quiet_hours_volume
```

</details>

### YAML 中的选项

- **`threshold`**（`map`，必需）：条件检查的音量级别或范围：

  - `type: above`（不含边界）：当音量严格高于 `value` 时通过。
  - `type: below`（不含边界）：当音量严格低于 `value` 时通过。
  - `type: between`（含边界）：当音量介于 `value_min` 和 `value_max` 之间，或等于其中之一时通过。
  - `type: outside`（不含边界）：当音量低于 `value_min` 或高于 `value_max` 时通过。

  对于固定阈值，使用 `number` 并指定 0 到 100 的百分比。对于动态阈值，使用 `entity` 并指定一个以 `%` 为单位的 `input_number`、`number` 或 `sensor` 实体。
- **`behavior`**（`string`，可选，默认 `any`）：当目标为多个媒体播放器时，控制结果如何组合：

  - `any`（用户界面中为**任意**，默认）：只要至少一个目标媒体播放器满足阈值即通过。
  - `all`（用户界面中为**全部**）：只有当所有目标媒体播放器都满足阈值时才通过。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：音量必须满足阈值多长时间后条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 media_player 实体。

- **实体**：一个特定的 media_player 实体，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 media_player 实体。
- **区域**：某个房间或区域中的每个 media_player 实体。
- **楼层**：某个楼层上的每个 media_player 实体。
- **标签**：共享某个标签的每个 media_player 实体。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 media_player 实体。

### 多个目标时的行为

当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，**条件通过方式**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。
- **全部**：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。

## 须知

- 阈值辅助元素（helper）实体必须以 `%` 为单位。如果您想从用户界面调整限制，请先单独创建一个 辅助元素。

- 处于 `unavailable` 或 `unknown` 状态的 Media players 会被跳过。使用 **Any** 时，只要其他目标 media players 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 media players 都匹配，条件才通过。如果所有目标 media players 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

- 如果您想在音量越过限制的那一刻做出反应，请使用[媒体播放器音量越过阈值](/home-assistant/triggers/media_player.volume_crossed_threshold/)。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：仅当接收机足够安静时才发送语音消息

当洗衣机完成时，仅当接收机音量低于 35% 时才发送语音播报。

- **触发器**：状态改变
  - **实体**：洗衣机完成传感器
  - **到**：开启
- **条件**：媒体播放器音量
  - **目标**：客厅接收机
  - **阈值**：低于 35%
- **动作**：播放媒体
  - **目标**：客厅接收机

<details>
<summary>安静时段语音播报的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Send a voice message only when the receiver is quiet enough"
  triggers:
    - trigger: state
      entity_id: binary_sensor.washer_finished
      to: "on"
  conditions:
    - condition: media_player.is_volume
      target:
        entity_id: media_player.living_room_receiver
      options:
        threshold:
          type: below
          value:
            number: 35
  actions:
    - action: media_player.play_media
      target:
        entity_id: media_player.living_room_receiver
      data:
        media_content_id: "media-source://tts/washer-finished"
        media_content_type: "music"
```

</details>

</details>

### 自动化：仅当每个播放器都低于音量限制时才启动清扫机器人

当 Alex 离家时，仅当楼下每个目标媒体播放器的音量都低于 20% 时才启动扫地机器人。

- **触发器**：离开地理位置区域（zone）
  - **目标**：Alex
  - **地理位置区域**：家
- **条件**：媒体播放器音量
  - **目标**：楼下
  - **阈值**：低于 20%
  - **条件通过条件**：全部
- **动作**：启动吸尘器
  - **目标**：扫地机器人

<details>
<summary>启动扫地机器人前检查房间音量的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Start the vacuum only when every player is quiet"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.alex
      options:
        zone: zone.home
  conditions:
    - condition: media_player.is_volume
      target:
        area_id: downstairs
      options:
        threshold:
          type: below
          value:
            number: 20
        behavior: all
  actions:
    - action: vacuum.start
      target:
        entity_id: vacuum.main_floor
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



- [媒体播放器已静音](/home-assistant/conditions/media_player.is_muted/)：测试一个或多个媒体播放器是否已静音。




- [媒体播放器正在播放](/home-assistant/conditions/media_player.is_playing/)：测试一个或多个媒体播放器是否正在播放。

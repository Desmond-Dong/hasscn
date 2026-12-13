---
title: 媒体播放器当前信号源
condition: media_player.is_current_source
domain: media_player
description: 测试一个或多个媒体播放器是否设置为特定信号源。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - media_player.is_on
  - media_player.is_playing
  - media_player.is_volume
search: false
---

# 媒体播放器当前信号源

当媒体播放器实体被设置为你所选的信号源之一时，**媒体播放器当前信号源**条件通过。信号源是设备可以切换的输入，并且因设备而异：电视可能提供 **HDMI 1**、**HDMI 2** 和 **TV**，而功放可能提供 **Phono**、**Stream** 或 **Coax1**。当你希望自动化仅在媒体播放器处于特定输入时运行，请使用**媒体播放器当前信号源**，例如仅在接收机切换到蓝光播放器时调暗灯光。

当你定位多个媒体播放器时，条件的**条件通过条件（Condition passes if）**选项控制检查结果的组合方式。你可以要求任意一个目标媒体播放器处于所选信号源，也可以要求所有媒体播放器都处于所选信号源。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用**媒体播放器当前信号源**：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择要检查的内容。在**按目标**下（参见[目标](#targets)），选择媒体播放器所在的区域，或选择设备、特定实体、楼层或标签。
5. 在该目标显示的条件中，选择**媒体播放器当前信号源**。
6. 在**信号源**下，选择一个或多个要检查的信号源。列表显示目标媒体播放器提供的信号源。你也可以输入列表中没有的信号源。
7. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**。
8. 在**至少持续**下，输入媒体播放器必须在所选信号源上保持多久条件才通过。
9. 选择**保存**。

### UI 中的选项

- **`Source`**：要检查的信号源。列表显示目标媒体播放器提供的信号源，你也可以输入列表中没有的信号源。信号源因设备而异，通常包括 **HDMI 1**、**TV**、**Bluetooth** 或 **Phono** 等输入。
- **`Condition passes if`**：当定位多个媒体播放器时，控制结果的组合方式：

  - **任意**：如果至少一个目标媒体播放器处于所选信号源之一，则通过（默认）。
  - **全部**：仅当每个报告信号源的目标媒体播放器都处于所选信号源之一时才通过。
- **`For at least`**：媒体播放器必须在所选信号源上保持多久条件才通过。默认为 `0`（立即通过）。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，**媒体播放器当前信号源**写作 `media_player.is_current_source`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: media_player.is_current_source
  target:
    entity_id: media_player.amplifier
  options:
    source: "Phono"
```

</details>

当功放当前设置为 `Phono` 信号源时，此条件通过。

要检查多个信号源中的任意一个：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: media_player.is_current_source
  target:
    entity_id: media_player.living_room_tv
  options:
    source:
      - "HDMI 1"
      - "HDMI 2"
```

</details>

### YAML 中的选项

- **`source`**（`[string, list]`，必需）：要检查的信号源。接受单个信号源字符串或信号源字符串列表。每个信号源必须与媒体播放器报告的名称完全匹配，包括大小写。
- **`behavior`**（`string`，可选，默认 `any`）：当定位多个媒体播放器时，控制结果的组合方式：

  - `any`（UI 中为**任意**，默认）：如果至少一个目标媒体播放器处于所选信号源之一，则通过。
  - `all`（UI 中为**全部**）：仅当每个报告信号源的目标媒体播放器都处于所选信号源之一时才通过。
- **`for`**（`[ string, integer, map]`，可选，默认 `00:00:00`）：媒体播放器必须在所选信号源上保持多久条件才通过。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:05:00` 表示等待 5 分钟。有关所有可接受格式的列表，请参阅 [YAML 中的时长格式](/home-assistant/docs/automation/durations/#duration-formats-in-yaml)。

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

## 了解更多

- 可用的信号源完全取决于设备。Home Assistant 仅显示目标媒体播放器报告的信号源。
- 该条件检查媒体播放器报告的信号源。这包括那些报告当前信号源但无法从 Home Assistant 切换到其他信号源的媒体播放器。
- 某些媒体播放器仅在其开机时才报告信号源列表。如果你在构建自动化时设备处于关闭状态，**信号源**下拉列表可能为空。请打开设备以选择信号源，或手动输入。
- 处于关闭、`unavailable`、`unknown` 或未报告信号源的媒体播放器不参与检查。媒体播放器在关闭时不会报告信号源。使用**任意**时，它们不会使条件通过。使用**全部**时，它们不会使条件失败。如果所有目标媒体播放器都未报告信号源，**任意**将失败，**全部**将通过。若还要求数据媒体播放器处于开启状态，请将此条件与[媒体播放器已开启](/home-assistant/conditions/media_player.is_on/)结合使用。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：仅为蓝光信号源激活影院场景

当你按下电影之夜按钮时，激活影院场景，但仅当客厅接收机已切换到 **HDMI 1**（蓝光）信号源时。

- **触发器**：状态改变
  - **目标**：电影之夜输入按钮
- **条件**：媒体播放器当前信号源
  - **目标**：客厅接收机
  - **信号源**：HDMI 1
- **动作**：激活场景
  - **目标**：影院场景

<details>
<summary>影院场景的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Activate cinema scene for Blu-ray"
  triggers:
    - trigger: state
      entity_id: input_button.movie_night
  conditions:
    - condition: media_player.is_current_source
      target:
        entity_id: media_player.living_room_receiver
      options:
        source: "HDMI 1"
  actions:
    - action: scene.turn_on
      target:
        entity_id: scene.cinema
```

</details>

</details>

### 自动化：当功放处于外部输入时发送提醒

每天晚上，如果功放处于其外部输入之一，则发送提醒以切换回流媒体。

- **触发器**：时间
  - **在时间**：`22:00:00`
- **条件**：媒体播放器当前信号源
  - **目标**：功放
  - **信号源**：Coax1, Opt1
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>外部输入提醒的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Remind me that the amplifier is on an external input"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: media_player.is_current_source
      target:
        entity_id: media_player.amplifier
      options:
        source:
          - "Coax1"
          - "Opt1"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The amplifier is still on an external input."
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



- [媒体播放器已开启](/home-assistant/conditions/media_player.is_on/)：测试一个或多个媒体播放器是否已开启。




- [媒体播放器正在播放](/home-assistant/conditions/media_player.is_playing/)：测试一个或多个媒体播放器是否正在播放。




- [媒体播放器音量](/home-assistant/conditions/media_player.is_volume/)：测试一个或多个媒体播放器的音量。

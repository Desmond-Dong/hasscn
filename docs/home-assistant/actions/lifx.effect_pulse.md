---
title: 脉冲效果
action: lifx.effect_pulse
domain: lifx
description: 通过切换到某种颜色再切回，在 LIFX 灯上运行闪烁效果。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - lifx.effect_colorloop
  - lifx.effect_stop
  - lifx.set_state
search: false
---

# 脉冲效果

**LIFX: Pulse effect** 动作会在 LIFX 灯上运行闪烁效果，方法是切换到某种颜色再切回。这是引起他人注意的好方法，例如在门铃响起或门未关时让走廊灯闪烁。

这是一个软件效果，这意味着 Home Assistant 会通过网络驱动每一次颜色变化。它适用于每一盏 LIFX 灯，包括仅支持白色的型号。效果结束后，每盏灯都会恢复到效果开始前的颜色和电源状态。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本运行脉冲效果：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **LIFX: Pulse effect**。
6. 选择你想要控制的对象。在 **按目标** 下（参见 [目标](#targets)），选择你的 LIFX 灯所在的区域（例如客厅或卧室）。你也可以选择楼层、设备、特定实体或标签。
7. 选择 **模式** 以选择颜色如何变化，然后通过 **颜色名称**、**RGB 颜色**、**色相/饱和度颜色**、**XY 颜色** 或 **色温** 之一选择闪烁颜色。
8. _可选_：设置 **循环次数** 以多次闪烁，设置 **周期** 以让每次闪烁更快或更慢。
9. 选择 **保存**。

### UI 中的选项

- **`模式`**（可选）：决定颜色如何变化。以下之一：`blink`（直接切换到新颜色）、`breathe`（淡入新颜色再淡回）、`ping`（新颜色的短脉冲）、`strobe`（在颜色变化之间灯会关闭）或 `solid`（在循环之间灯保持新颜色）。默认为 `blink`。
- **`亮度值`**（可选）：临时颜色的亮度，其中 1 是灯支持的最低亮度，255 是最高亮度。留空则保持当前亮度。
- **`亮度`**（可选）：亮度的替代选项，以 1 到 100 的百分比表示。使用此项或亮度值，二者只能选其一。
- **`颜色名称`**（可选）：用于临时颜色的可读颜色名称，例如 `red` 或 `green`。颜色选项只能使用其中一个。
- **`RGB 颜色`**（可选）：以 RGB 格式表示的临时颜色，为由三个 0 到 255 的数字组成的列表。颜色选项只能使用其中一个。
- **`色相/饱和度颜色`**（可选）：以两个数字组成的列表表示的临时颜色：色相从 0 到 360，饱和度从 0 到 100，例如 `[300, 70]`。颜色选项只能使用其中一个。
- **`XY 颜色`**（可选）：以两个 CIE 1931 x 和 y 坐标组成的列表表示的临时颜色，每个坐标从 0 到 1，例如 `[0.52, 0.43]`。颜色选项只能使用其中一个。
- **`色温`**（可选）：以白色色温表示的临时颜色，从 1500 到 9000 开尔文。颜色选项只能使用其中一个。
- **`周期`**（可选）：单次闪烁的持续时间，单位为秒。接受 0.05 到 60 秒。如果留空，`strobe` 模式使用 0.1 秒，其他所有模式使用 1 秒。
- **`循环次数`**（可选）：效果运行的次数，从 1 到 10000。如果留空，`strobe` 模式运行 10 个循环，其他所有模式运行 1 个循环。
- **`电源开启`**（可选）：将其关闭可跳过当前处于关闭状态的灯。开启时，这些灯会为效果临时开启。默认开启。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `lifx.effect_pulse`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lifx.effect_pulse
  target:
    entity_id: light.office
  data:
    color_name: "red"
    mode: breathe
    cycles: 3
```

</details>

这会让办公室的灯以红色呼吸三次，然后恢复到之前的颜色。

### YAML 中的选项

- **`mode`**（`string`，可选，默认 `blink`）：决定颜色如何变化。以下之一：`blink`（直接切换到新颜色）、`breathe`（淡入新颜色再淡回）、`ping`（新颜色的短脉冲）、`strobe`（在颜色变化之间灯会关闭）或 `solid`（在循环之间灯保持新颜色）。
- **`brightness`**（`integer`，可选）：临时颜色的亮度，其中 1 是灯支持的最低亮度，255 是最高亮度。留空则保持当前亮度。不能与 `brightness_pct` 组合使用。
- **`brightness_pct`**（`float`，可选）：`brightness` 的替代选项，以 1 到 100 的百分比表示。不能与 `brightness` 组合使用。
- **`color_name`**（`string`，可选）：用于临时颜色的可读颜色名称，例如 `red` 或 `green`。只能使用 `color_name`、`rgb_color`、`hs_color`、`xy_color` 或 `color_temp_kelvin` 中的一个。
- **`rgb_color`**（`list`，可选）：以 RGB 格式表示的临时颜色，为由三个 0 到 255 的数字组成的列表。只能使用 `color_name`、`rgb_color`、`hs_color`、`xy_color` 或 `color_temp_kelvin` 中的一个。
- **`hs_color`**（`list`，可选）：以色相（0 到 360）和饱和度（0 到 100）表示的临时颜色。只能使用 `color_name`、`rgb_color`、`hs_color`、`xy_color` 或 `color_temp_kelvin` 中的一个。
- **`xy_color`**（`list`，可选）：以 CIE 1931 x 和 y 坐标表示的临时颜色，每个坐标从 0 到 1。只能使用 `color_name`、`rgb_color`、`hs_color`、`xy_color` 或 `color_temp_kelvin` 中的一个。
- **`color_temp_kelvin`**（`integer`，可选）：以白色色温表示的临时颜色，从 1500 到 9000 开尔文。只能使用 `color_name`、`rgb_color`、`hs_color`、`xy_color` 或 `color_temp_kelvin` 中的一个。
- **`period`**（`float`，可选）：单次闪烁的持续时间，单位为秒，从 0.05 秒起。UI 最多提供 60 秒，步长为 0.05。如果留空，`strobe` 模式使用 0.1 秒，其他所有模式使用 1 秒。
- **`cycles`**（`float`，可选）：效果运行的次数，从 1 起。UI 最多提供 10000。如果留空，`strobe` 模式运行 10 个循环，其他所有模式运行 1 个循环。
- **`power_on`**（`boolean`，可选，默认 `true`）：设置为 false 可跳过当前处于关闭状态的灯。为 true 时，这些灯会为效果临时开启。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 light 实体 运行动作。

- **实体**：一个特定的 light 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 light 实体。
- **区域**：某个房间或区域中的所有 light 实体。
- **楼层**：某个楼层上的所有 light 实体。
- **标签**：共享某个标签的所有 light 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 light 实体。

## 注意事项

- 此动作仅适用于属于 LIFX 集成 的灯。当你按实体定位灯，而其中没有一盏是 LIFX 灯时，Home Assistant 会报告错误：“The targets of action lifx.effect_pulse include no LIFX light”。当你定位的区域、楼层、设备或标签中没有任何 LIFX 灯时，什么也不会发生，也不会返回错误。
- 脉冲效果适用于每一盏 LIFX 灯，包括仅支持白色的型号，例如 LIFX White 和 Mini White。
- 如果你不设置颜色，每盏灯会使用自己当前的颜色闪烁，因此只有在你更改亮度或模式时闪烁才可见。
- 由于这是软件效果，Home Assistant 会通过网络发送每一次颜色变化。在很多盏灯上使用极短的周期时，看起来可能不如 [移动效果](/home-assistant/actions/lifx.effect_move/) 这样的固件效果那么均匀。
- 启动脉冲效果会替换同一盏灯上已经在运行的软件效果，例如 [颜色循环效果](/home-assistant/actions/lifx.effect_colorloop/)。它不会清除移动、火焰、变形或天空等固件效果，因此如果其中一种正在运行，请先运行 [停止效果](/home-assistant/actions/lifx.effect_stop/)。
- 要在效果完成所有循环之前结束它，请使用 [停止效果](/home-assistant/actions/lifx.effect_stop/)。
- 你也可以通过常规的 [`light.turn_on`](/home-assistant/actions/light.turn_on/) 动作，将其效果设置为 `effect_pulse`，以默认选项启动此效果。当你想要控制颜色、模式、周期或循环次数时，请使用这个专用动作。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：前门打开时让走廊灯闪烁

当前门打开时，让走廊灯闪蓝光两次，以便你在另一个房间也能注意到。

- **触发器**：状态变化
  - **实体**：前门传感器
  - **从**：关闭
  - **到**：打开
- **动作**：LIFX: Pulse effect
  - **目标**：走廊灯（`light.hallway`）
  - **颜色名称**：`blue`
  - **模式**：呼吸
  - **循环次数**：`2`

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Flash the hallway light when the front door opens"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      from: "off"
      to: "on"
  actions:
    - action: lifx.effect_pulse
      target:
        entity_id: light.hallway
      data:
        color_name: "blue"
        mode: breathe
        cycles: 2
```

</details>

### 自动化：洗衣机完成时让办公室灯闪烁

当洗衣机功率降到 5 W 以下时，让办公室灯闪绿光，并向你的手机发送通知。

- **触发器**：数值状态跨过阈值
  - **实体**：洗衣机功率
  - **低于**：`5`
  - **持续至少**：`00:02:00`
- **动作**：LIFX: Pulse effect
  - **目标**：办公室灯（`light.office`）
  - **颜色名称**：`green`
  - **模式**：呼吸
  - **循环次数**：`5`
  - **周期**：`2` 秒
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Flash the office light when the washing machine finishes"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.washing_machine_power
      below: 5
      for: "00:02:00"
  actions:
    - action: lifx.effect_pulse
      target:
        entity_id: light.office
      data:
        color_name: "green"
        mode: breathe
        cycles: 5
        period: 2
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The washing machine has finished.
```

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::










## 相关动作

探索相关动作：



- [彩色循环效果](/home-assistant/actions/lifx.effect_colorloop/)：在 LIFX 灯上运行一种让颜色沿色轮循环的效果。




- [停止效果](/home-assistant/actions/lifx.effect_stop/)：停止 LIFX 灯上正在运行的效果。




- [设置状态](/home-assistant/actions/lifx.set_state/)：一步更改 LIFX 灯的颜色、亮度和电源状态。

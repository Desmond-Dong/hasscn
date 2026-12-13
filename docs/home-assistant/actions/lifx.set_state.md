---
title: 设置状态
action: lifx.set_state
domain: lifx
description: 一步更改 LIFX 灯的颜色、亮度和电源状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - lifx.paint_theme
  - lifx.set_hev_cycle_state
  - lifx.effect_stop
search: false
---

# 设置状态

**LIFX: 设置状态**动作为 LIFX 灯设置颜色和亮度，并可以选择同时打开或关闭灯。与 [`light.turn_on`](/home-assistant/actions/light.turn_on/)（它总是会将灯打开）不同，除非你要求更改电源状态，否则此动作不会改变电源状态。这使得它非常适合在灯仍处于关闭状态时预先设置其外观，这样当运动传感器、按钮或其他自动化将其打开时，灯就会以你想要的方式亮起。

此动作接受 `light.turn_on` 接受的所有颜色和亮度选项，例如**颜色名称**、**亮度**或**色温**，并在此基础上增加了一些 LIFX 专属选项。它适用于 LIFX 集成提供的任何灯。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中设置 LIFX 灯的状态：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果你要设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **LIFX: 设置状态**。
6. 选择你要控制的对象。在**按目标**下（参见[目标](#targets)），选择你的 LIFX 灯所在的区域（例如客厅或卧室）。你也可以选择楼层、设备、特定实体或标签。
7. 选择你想要的颜色和亮度。_可选_：要同时打开或关闭灯，请启用**电源**并进行设置。如果你不设置**电源**，灯将保持其当前的电源状态。
8. 选择**保存**。

### UI 中的选项

- **`Power`**（可选）：打开或关闭灯。不设置此项则保持当前电源状态。
- **`Transition`**（可选）：达到最终状态所需的时间（以秒为单位），范围为 0 到 3600。
- **`Zones`**（可选）：要在多区域灯（如 LIFX Z、Lightstrip 和 Beam）上更改的区域编号。区域从 0 开始计数。未列出的区域将保持其当前颜色。
- **`Infrared`**（可选）：自动红外级别，范围为 0 到 255，在 LIFX Nightvision 灯泡亮度较低时使用。此选项已弃用。

你还可以设置[**打开灯**](/home-assistant/actions/light.turn_on/)动作提供的任何颜色和亮度选项，例如**颜色名称**、**亮度**、**色温**或**效果**。

:::important
**Infrared** 选项已弃用。请改用 Home Assistant 为每个 LIFX Nightvision 灯泡创建的**红外亮度**实体。在自动化或脚本中，使用[**选择选项**](/home-assistant/actions/select.select_option/)动作来定位该实体。如果你仍然使用 **Infrared**，Home Assistant 会记录一条警告，指向正确的实体。
:::

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `lifx.set_state`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lifx.set_state
  target:
    entity_id: light.living_room
  data:
    color_name: "blue"
    brightness: 120
    transition: 2
```

</details>

这会在两秒内将客厅灯淡化为蓝色，亮度为 120，同时不改变灯的开关状态。

### YAML 中的选项

- **`power`**（`boolean`，可选，默认 `可选，参见描述`）：设置为 true 打开灯，或设置为 false 关闭灯。不设置此项则保持当前电源状态。
- **`transition`**（`float`，可选）：达到最终状态所需的时间（以秒为单位），范围为 0 到 3600。
- **`zones`**（`list`，可选）：要在多区域灯（如 LIFX Z、Lightstrip 和 Beam）上更改的区域编号列表。区域从 0 开始计数。未列出的区域将保持其当前颜色。
- **`infrared`**（`integer`，可选）：自动红外级别，范围为 0 到 255，在 LIFX Nightvision 灯泡亮度较低时使用。此选项已弃用。请改用配合 select.select_option 动作的红外亮度实体。

你还可以使用 [`light.turn_on`](/home-assistant/actions/light.turn_on/) 动作接受的任何颜色和亮度选项，例如 `color_name`、`brightness`、`brightness_pct`、`hs_color`、`rgb_color`、`xy_color`、`color_temp_kelvin` 或 `effect`。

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

## 须知

- 如果你不指定 `power` 选项，灯将保持其当前的电源状态。没有默认值，因此除非你明确要求，否则此动作不会打开或关闭灯。
- `infrared` 选项已弃用。Home Assistant 会记录一条警告，提示你改用配合 [`select.select_option`](/home-assistant/actions/select.select_option/) 动作的**红外亮度**实体，并且如果目标不是 LIFX Nightvision 灯泡，则会返回错误。
- `zones` 选项仅适用于多区域灯。对于其他任何 LIFX 灯，该选项会被忽略，整盏灯都会更改颜色。
  - LIFX Z 和 Lightstrip 每段有 8 个区域，最多 10 段，最多 80 个区域（编号 0 到 79）。
  - LIFX Beam 每段有 10 个区域，外加每个转角件 1 个区域，最多 8 段和 2 个转角，最多 82 个区域（编号 0 到 81）。
  - LIFX String 每个灯泡有 3 个区域，每段有 12 个灯泡，如果连接三段，最多 108 个区域（编号 0 到 107）。
  - LIFX Neon Flex 有两种长度：6.5 英尺/2 米的有 24 个区域，16 英尺/5 米的有 60 个区域，如果连接两段 16 英尺/5 米的灯带，最多 120 个区域（编号 0 到 119）。
- 要一步在灯上绘制多种颜色，请使用[绘制主题](/home-assistant/actions/lifx.paint_theme/)，而不是逐个列出区域。
- 此动作会为你停止正在运行的软件效果，例如脉冲（Pulse）或颜色循环（Color loop）。如果正在运行固件效果（例如 Move、Flame、Morph 或 Sky），请先使用[停止效果](/home-assistant/actions/lifx.effect_stop/)，以免你的新颜色被覆盖。
- 此动作仅适用于 LIFX 集成提供的灯。目标中的其他灯不会受到影响，如果你指定了非 LIFX 灯，Home Assistant 会记录警告而不是返回错误。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在走廊灯亮起之前进行预设

在日落时，将走廊灯设置为昏暗的暖色，但不打开它们。当晚些时候运动传感器将其打开时，它们会以该设置亮起，而不是明亮的白天设置。

- **触发器**：日落
- **动作**：LIFX: 设置状态
  - **目标**：走廊灯（`light.hallway`）
  - **颜色名称**：`orange`
  - **亮度百分比**：`15`

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Preset the hallway lights for the evening"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: lifx.set_state
      target:
        entity_id: light.hallway
      data:
        color_name: "orange"
        brightness_pct: 15
```

</details>

### 自动化：前门打开时突出显示灯带的一部分

当前门打开时，将灯带的前五个区域变为红色并打开灯带。灯带的其余部分保持其当前颜色。

- **触发器**：状态改变
  - **实体**：前门传感器
  - **到**：打开
- **动作**：LIFX: 设置状态
  - **目标**：灯带（`light.light_strip`）
  - **区域**：`[0, 1, 2, 3, 4]`
  - **颜色名称**：`red`
  - **电源**：开
  - **过渡时间**：`1` 秒

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Highlight the light strip when the front door opens"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
  actions:
    - action: lifx.set_state
      target:
        entity_id: light.light_strip
      data:
        zones:
          - 0
          - 1
          - 2
          - 3
          - 4
        color_name: "red"
        power: true
        transition: 1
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



- [绘制主题](/home-assistant/actions/lifx.paint_theme/)：在一个或多个 LIFX 灯上绘制提供的主题或自定义调色板。




- [设置 HEV 循环状态](/home-assistant/actions/lifx.set_hev_cycle_state/)：在 LIFX Clean 灯泡上启动或停止 HEV（Clean）循环。




- [停止效果](/home-assistant/actions/lifx.effect_stop/)：停止 LIFX 灯上正在运行的效果。

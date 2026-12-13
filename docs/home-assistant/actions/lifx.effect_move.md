---
title: Move 效果
action: lifx.effect_move
domain: lifx
description: 在多区域 LIFX 灯（如 LIFX Z、Lightstrip 或 Beam）上启动基于固件的 Move 效果。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - lifx.paint_theme
  - lifx.set_state
  - lifx.effect_colorloop
  - lifx.effect_stop
search: false
---

# Move 效果

使用此动作在多区域 LIFX 灯上启动基于固件的 Move 效果。该效果会将灯上已有的颜色沿灯的长度方向滚动，因此非常适合用作电视后方、厨房台面下方或走廊沿线的氛围照明。

Move 效果在灯本身上运行，因此即使 Home Assistant 重启也会继续。由于灯是对其现有颜色进行动画处理，当所有区域都设置为相同颜色时，该效果将不可见。请通过选择一个主题，或先使用 [Paint theme](/home-assistant/actions/lifx.paint_theme/) 或 [Set state](/home-assistant/actions/lifx.set_state/) 设置颜色，为灯提供可移动的内容。要停止该效果，请使用 [Stop effect](/home-assistant/actions/lifx.effect_stop/)。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中启动 Move 效果：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **LIFX: Move effect**。
6. 选择您想要控制的对象。在 **按目标** 下（参见 [目标](#targets)），选择您的 LIFX 灯所在的区域（例如客厅或卧室）。您也可以选择楼层、设备、特定实体或标签。
7. 设置 **速度** 和 **方向** 来控制动画。要在效果开始前为灯重新着色，请在 **主题** 中选择一个值。
8. 选择 **保存**。

### UI 中的选项

- **`Speed`**（可选）：效果沿灯的长度方向移动一遍所需的时长（以秒为单位）。请选择 0.1 到 60 之间的值。默认为 3 秒。
- **`Direction`**（可选）：颜色沿灯移动的方向。选择 `right` 或 `left`。默认为 `right`。
- **`Theme`**（可选）：在效果开始前设置到灯上的预定义颜色主题。留空则对灯当前已显示的颜色进行动画处理。
- **`Power on`**（可选）：关闭此项可保持当前处于关闭状态的灯不被改动。默认开启。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `lifx.effect_move`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lifx.effect_move
  target:
    entity_id: light.living_room_strip
  data:
    speed: 5
    direction: left
```

</details>

这会将客厅灯带上已有的颜色向左滚动，一个完整周期需要五秒钟。

### YAML 中的选项

- **`speed`**（`float`，可选，默认 `3.0`）：效果沿灯的长度方向移动一遍所需的时长（以秒为单位）。接受 0.1 到 60 之间的值，步长为 0.1。
- **`direction`**（`string`，可选，默认 `right`）：颜色沿灯移动的方向。接受 `right` 或 `left`。
- **`theme`**（`string`，可选）：在效果开始前设置到灯上的预定义颜色主题。如果省略此项，灯将保持其当前已显示的颜色。
- **`power_on`**（`boolean`，可选，默认 `true`）：设置为 false 可保持当前处于关闭状态的灯不被改动。

## 可用主题

LIFX 集成页面的 [主题](/home-assistant/integrations/lifx/#themes) 部分按类别列出了所有主题，以及已重命名和已停用的主题及其替代主题。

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

- 只有多区域灯才能运行 Move 效果，即 LIFX Z、Lightstrip、Beam、Neon、Outdoor Neon、String 和 Permanent Outdoor。如果您的目标还包含其他 LIFX 灯，这些灯将被跳过，而动作的其余部分仍会运行。
- 当您按实体指定灯的目标，而其中没有 LIFX 灯时，动作将失败并显示消息 "The targets of action lifx.effect_move include no LIFX light"。如果其中包含 LIFX 灯但没有多区域灯，则会失败并显示 "The targets of action lifx.effect_move include no LIFX multizone light"。当您改为指定区域、楼层、设备或标签时，无法运行该效果的灯将被忽略，且不会返回错误。
- **主题** 是可选的，如果您不选择，Home Assistant 不会应用任何主题，灯将保持其当前已显示的颜色。当您想要一个已知的起始状态时，请选择一个主题。
- 当灯上的所有区域颜色相同时，该效果不可见。请先使用 [Paint theme](/home-assistant/actions/lifx.paint_theme/) 或 [Set state](/home-assistant/actions/lifx.set_state/) 为灯提供多种颜色的组合，或在此动作中选择一个主题。
- 您可以在效果运行时更改颜色。动画将使用新颜色继续。
- **Power on** 默认开启，因此处于关闭状态的灯会在效果开始前被打开。
- 要停止动画，请使用 [Stop effect](/home-assistant/actions/lifx.effect_stop/)。
- 您也可以通过调用 [Turn on light](/home-assistant/actions/light.turn_on/) 并将 effect 设置为 `effect_move`，以默认选项启动此效果。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：日落时启动移动灯光效果

当太阳落山时，在客厅灯带上营造夜晚氛围，让颜色缓缓向左漂移。

- **触发器**：日落
- **动作**：LIFX: Move effect
  - **目标**：客厅灯带（`light.living_room_strip`）
  - **速度**：`10` 秒
  - **主题**：Evening

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Start the Move effect at sunset"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: lifx.effect_move
      target:
        entity_id: light.living_room_strip
      data:
        speed: 10
        theme: evening
```

</details>

### 自动化：用简短的灯光秀欢迎某人回家

当有人到家时，在走廊灯条上运行一段快速、多彩的动画两分钟，然后停止。

- **触发器**：状态改变
  - **实体**：Anne person
  - **到**：Home
- **动作**：LIFX: Move effect
  - **目标**：走廊灯条（`light.hallway_beam`）
- **动作**：LIFX: Stop effect
  - **目标**：走廊灯条（`light.hallway_beam`）

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Welcome home light show"
  triggers:
    - trigger: state
      entity_id: person.anne
      to: "home"
  actions:
    - action: lifx.effect_move
      target:
        entity_id: light.hallway_beam
      data:
        speed: 1.5
        theme: party
    - delay:
        minutes: 2
    - action: lifx.effect_stop
      target:
        entity_id: light.hallway_beam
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




- [设置状态](/home-assistant/actions/lifx.set_state/)：一步更改 LIFX 灯的颜色、亮度和电源状态。




- [彩色循环效果](/home-assistant/actions/lifx.effect_colorloop/)：在 LIFX 灯上运行一种让颜色沿色轮循环的效果。




- [停止效果](/home-assistant/actions/lifx.effect_stop/)：停止 LIFX 灯上正在运行的效果。

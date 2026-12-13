---
title: 停止效果
action: lifx.effect_stop
domain: lifx
description: 停止 LIFX 灯上正在运行的效果。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - lifx.effect_pulse
  - lifx.effect_colorloop
  - lifx.effect_move
  - lifx.effect_flame
  - lifx.effect_morph
  - lifx.effect_sky
  - lifx.set_state
search: false
---

# 停止效果

**LIFX: 停止效果**动作会停止 LIFX 灯上正在运行的效果。使用它可以结束一个会一直运行直到你手动停止的效果，例如[颜色循环效果](/home-assistant/actions/lifx.effect_colorloop/)或[移动效果](/home-assistant/actions/lifx.effect_move/)，也可以提前结束一个较长的效果。

一次调用即可涵盖两类效果。Home Assistant 会停止它自己运行的效果，例如脉冲（Pulse）和颜色循环（Color loop），同时也会关闭在灯自身固件上运行的效果，例如移动（Move）、火焰（Flame）、变形（Morph）和天空（Sky）。未在运行效果的灯不会受到影响，因此将此动作指向整个区域或楼层是安全的。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中停止正在运行的效果：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新的自动化**。
3. 如果你正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **LIFX: 停止效果**。
6. 选择你要控制的对象。在**按目标**下（参见[目标](#targets)），选择你的 LIFX 灯所在的区域（例如客厅或卧室）。你也可以选择楼层、设备、特定实体或标签。
7. 选择**保存**。

### 界面中的选项

此动作没有任何选项。你只需选择目标即可。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `lifx.effect_stop`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lifx.effect_stop
  target:
    entity_id: light.living_room
```

</details>

这会停止客厅灯上正在运行的任何效果。

### YAML 中的选项

此动作没有任何选项。你只需提供目标即可。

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

## 需要了解的事项

- 此动作仅适用于属于 LIFX 集成 的灯。当你按实体指定目标而其中没有 LIFX 灯时，Home Assistant 会报告错误：“动作 lifx.effect_stop 的目标中不包含 LIFX 灯”。当你指定的区域、楼层、设备或标签中不包含 LIFX 灯时，则不会发生任何事情，也不会返回错误。
- 无论停止哪种效果，每盏灯都会恢复到效果开始前的颜色和电源状态。对于软件效果（脉冲和颜色循环），Home Assistant 会恢复该状态；对于固件效果（移动、火焰、变形和天空），灯会自行恢复。
- 此动作可能会关闭灯。如果一盏灯在效果开始时处于关闭状态且启用了**开机**，那么停止效果时它会被重新关闭。
- 在一盏灯上启动脉冲或颜色循环会结束该灯上已在运行的另一个软件效果，但不会清除固件效果（如移动、火焰、变形或天空）。当你想用软件效果替换固件效果，或者想让灯停止动态效果而不启动新效果时，请先使用此动作。
- 你也可以通过常规的 [`light.turn_on`](/home-assistant/actions/light.turn_on/) 动作停止效果，只需将其效果设置为 `effect_stop`。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：睡前停止所有灯光效果

在晚上 11 点，停止 LIFX 灯上仍在运行的任何效果并将其关闭，这样整夜不会有任何东西继续动态变化。

- **触发器**：时间
  - **时间**：`23:00`
- **动作**：LIFX: 停止效果
  - **目标**：客厅灯（`light.living_room`）
- **动作**：关闭灯
  - **目标**：客厅灯（`light.living_room`）

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Stop light effects at bedtime"
  triggers:
    - trigger: time
      at: "23:00:00"
  actions:
    - action: lifx.effect_stop
      target:
        entity_id: light.living_room
    - action: light.turn_off
      target:
        entity_id: light.living_room
```

</details>

### 自动化：所有人离开时停止效果

当最后一个人离开家时，停止任何正在运行的效果，并向你的手机发送确认消息。

- **触发器**：数值状态越过阈值
  - **实体**：Home
  - **低于**：`1`
- **动作**：LIFX: 停止效果
  - **目标**：所有 LIFX 灯（`light.living_room`、`light.hallway`）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Stop light effects when everyone leaves"
  triggers:
    - trigger: numeric_state
      entity_id: zone.home
      below: 1
  actions:
    - action: lifx.effect_stop
      target:
        entity_id:
          - light.living_room
          - light.hallway
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The light effects have been stopped.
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



- [脉冲效果](/home-assistant/actions/lifx.effect_pulse/)：通过切换到某种颜色再切回，在 LIFX 灯上运行闪烁效果。




- [彩色循环效果](/home-assistant/actions/lifx.effect_colorloop/)：在 LIFX 灯上运行一种让颜色沿色轮循环的效果。




- [Move 效果](/home-assistant/actions/lifx.effect_move/)：在多区域 LIFX 灯（如 LIFX Z、Lightstrip 或 Beam）上启动基于固件的 Move 效果。




- [火焰效果](/home-assistant/actions/lifx.effect_flame/)：在矩阵型 LIFX 灯（如 LIFX Tile 或 Candle）上启动基于固件的火焰效果。




- [Morph 效果](/home-assistant/actions/lifx.effect_morph/)：在矩阵式 LIFX 灯（如 LIFX Tile 或 Candle）上启动基于固件的 Morph 效果。




- [天空效果](/home-assistant/actions/lifx.effect_sky/)：启动一个基于固件的效果，在 LIFX Ceiling、Luna、Mirror、E26 Candle 或 E26 Tube 上播放动态天空场景。




- [设置状态](/home-assistant/actions/lifx.set_state/)：一步更改 LIFX 灯的颜色、亮度和电源状态。

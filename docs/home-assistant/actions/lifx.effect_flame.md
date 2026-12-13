---
title: 火焰效果
action: lifx.effect_flame
domain: lifx
description: 在矩阵型 LIFX 灯（如 LIFX Tile 或 Candle）上启动基于固件的火焰效果。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - lifx.effect_morph
  - lifx.effect_sky
  - lifx.paint_theme
  - lifx.effect_stop
search: false
---

# 火焰效果

使用此动作在矩阵型 LIFX 灯（如 LIFX Tile 或 Candle）上启动基于固件的火焰效果。该效果会让温暖、摇曳的火焰在灯上流动，非常适合壁炉架、餐桌或房间里的温馨角落。

火焰效果在灯本身上运行，因此即使 Home Assistant 重启，效果也会继续。要停止效果，请使用[停止效果](/home-assistant/actions/lifx.effect_stop/)。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中启动火焰效果：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **LIFX: Flame effect**。
6. 选择您要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您的 LIFX 灯所在的区域（如客厅或卧室）。您也可以选择楼层、设备、特定实体或标签。
7. 设置 **Speed** 以控制火焰移动的速度。数值越小，火焰越活跃；数值越大，火焰越缓慢。
8. 选择 **Save**。

### UI 中的选项

- **`Speed`**（可选）：一次完整动画循环所需的时长（以秒为单位）。请选择 1 到 25 之间的整数。默认为 3 秒。
- **`Power on`**（可选）：关闭此项可保持当前处于关闭状态的灯不被改动。默认开启。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `lifx.effect_flame`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lifx.effect_flame
  target:
    entity_id: light.mantel_candle
  data:
    speed: 5
```

</details>

这会在壁炉架蜡烛上启动缓慢、柔和的火焰，一次完整循环需要五秒钟。

### YAML 中的选项

- **`speed`**（`integer`，可选，默认 `3`）：一次完整动画循环所需的时长（以秒为单位）。接受 1 到 25 之间的整数。
- **`power_on`**（`boolean`，可选，默认 `true`）：设置为 false 可保持当前处于关闭状态的灯不被改动。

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

- 只有矩阵型灯支持火焰效果，即 LIFX Tile、Candle、Path、Spot、Tube、Luna、Mirror 和 Ceiling。如果您的目标还包含其他 LIFX 灯，这些灯将被跳过，动作的其余部分仍会运行。
- 当您按实体指定灯的目标，而其中没有 LIFX 灯时，动作会失败并显示消息 "The targets of action lifx.effect_flame include no LIFX light"。如果其中包含 LIFX 灯但没有矩阵型灯，则会失败并显示 "The targets of action lifx.effect_flame include no LIFX matrix light"。当您改为指定区域、楼层、设备或标签时，无法运行该效果的灯将保持原样，不会返回错误。
- 火焰效果使用其自带的内置颜色，因此没有主题或调色板选项。如果您想自行选择颜色，请改用 [Morph 效果](/home-assistant/actions/lifx.effect_morph/)。
- **Power on** 默认开启，因此处于关闭状态的灯会在效果开始前被打开。
- 要停止动画，请使用[停止效果](/home-assistant/actions/lifx.effect_stop/)。
- 您也可以通过调用[打开灯](/home-assistant/actions/light.turn_on/)并将效果设置为 `effect_flame`，以默认选项启动此效果。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：日落时点亮虚拟蜡烛

每天傍晚太阳落山时，在壁炉架蜡烛上启动柔和的火焰。

- **触发器**：日落
- **动作**：LIFX: Flame effect
  - **目标**：壁炉架蜡烛（`light.mantel_candle`）
  - **速度**：`6` 秒

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Light the mantel candle at sunset"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: lifx.effect_flame
      target:
        entity_id: light.mantel_candle
      data:
        speed: 6
```

</details>

### 自动化：天黑后迎接访客

日落后当前门打开时，在玄关灯砖上运行活跃的火焰一分钟，然后停止。

- **触发器**：状态改变
  - **实体**：前门传感器
  - **到**：打开
- **条件**：太阳已落山
- **动作**：LIFX: Flame effect
  - **目标**：玄关灯砖（`light.entryway_tiles`）
- **动作**：LIFX: Stop effect
  - **目标**：玄关灯砖（`light.entryway_tiles`）

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Flame welcome at the front door"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
  conditions:
    - condition: sun.is_set
  actions:
    - action: lifx.effect_flame
      target:
        entity_id: light.entryway_tiles
      data:
        speed: 1
    - delay:
        minutes: 1
    - action: lifx.effect_stop
      target:
        entity_id: light.entryway_tiles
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



- [Morph 效果](/home-assistant/actions/lifx.effect_morph/)：在矩阵式 LIFX 灯（如 LIFX Tile 或 Candle）上启动基于固件的 Morph 效果。




- [天空效果](/home-assistant/actions/lifx.effect_sky/)：启动一个基于固件的效果，在 LIFX Ceiling、Luna、Mirror、E26 Candle 或 E26 Tube 上播放动态天空场景。




- [绘制主题](/home-assistant/actions/lifx.paint_theme/)：在一个或多个 LIFX 灯上绘制提供的主题或自定义调色板。




- [停止效果](/home-assistant/actions/lifx.effect_stop/)：停止 LIFX 灯上正在运行的效果。

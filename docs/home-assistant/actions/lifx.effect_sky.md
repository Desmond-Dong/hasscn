---
title: 天空效果
action: lifx.effect_sky
domain: lifx
description: 启动一个基于固件的效果，在 LIFX Ceiling、Luna、Mirror、E26 Candle 或 E26 Tube 上播放动态天空场景。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - lifx.effect_morph
  - lifx.effect_flame
  - lifx.paint_theme
  - lifx.effect_stop
search: false
---

# 天空效果

使用此动作在 LIFX Ceiling、Luna、Mirror、E26 Candle 或 E26 Tube 上播放动态天空场景。该效果在灯具自身的固件上运行，因此即使 Home Assistant 重新启动，它也会继续运行。你可以在三种天空类型之间选择：**云朵（Clouds）**、**日出（Sunrise）** 和 **日落（Sunset）**，每种类型的默认速度和颜色都与 LIFX 智能手机应用一致。

LIFX 应用将它们呈现为三个独立的效果。在 Home Assistant 中，它们是一个动作，你可以通过 **天空类型** 选项在它们之间进行选择。

这是一种不错的方式：早上在卧室以缓慢的日出开启新的一天，傍晚用日落放松下来，或者让轻柔的云朵动画在后台持续运行。如果你的目标中包含非矩阵灯的 LIFX 灯，这些灯会保持原样。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中运行天空效果：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你是在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他对象调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **LIFX: Sky effect**。
6. 选择你想控制的对象。在 **按目标** 下（参见 [目标](#targets)），选择灯具所在的区域（例如客厅或卧室）。你也可以选择楼层、设备、特定实体或标签。
7. 在 **天空类型** 中，选择要播放动画的天空，然后设置 **速度** 来控制动画的持续时间。
8. 选择 **保存**。

### 界面中的选项

- **`打开电源`**（可选）：在效果开始前打开灯具。默认为开启。将其关闭可让已经关闭的灯具保持原状。
- **`速度`**（可选）：对于 **日出** 和 **日落** 天空类型，指效果完成所需的时间，以秒为单位。对于 **云朵** 天空类型，指云朵在灯具上移动的速度。接受 0 到 86400 秒，默认为 50。为 0 时，效果会在 **持续时间** 内播放一次，此时你必须设置持续时间。
- **`持续时间`**（可选）：效果运行多长时间，以秒为单位，从 0 到 86400。默认为 0，表示效果一直运行，直到你停止它。
- **`天空类型`**（可选）：要播放动画的天空风格。可选择 **云朵**、**日出** 或 **日落**。默认为 **云朵**。
- **`云朵饱和度最小值`**（可选）：**云朵** 天空类型的最小云朵饱和度，从 0 到 255。默认为 50。
- **`云朵饱和度最大值`**（可选）：**云朵** 天空类型的最大云朵饱和度，从 0 到 255。默认为 180。
- **`调色板`**（可选）：一组 1 到 6 种颜色，用于代替所选天空类型的内置颜色。每种颜色都是一个色相（0 到 360）、饱和度（0 到 100）、亮度（0 到 100）和 Kelvin（1500 到 9000）值。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作引用为 `lifx.effect_sky`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lifx.effect_sky
  target:
    entity_id: light.lifx_ceiling
  data:
    sky_type: Sunrise
    speed: 600
```

</details>

这会在 LIFX Ceiling 灯上播放一段十分钟的日出。

### YAML 中的选项

- **`power_on`**（`boolean`，可选，默认 `true`）：在效果开始前打开灯具。设为 `false` 可让已经关闭的灯具保持原状。
- **`speed`**（`integer`，可选，默认 `50`）：对于 `Sunrise` 和 `Sunset` 天空类型，指效果完成所需的时间，以秒为单位。对于 `Clouds` 天空类型，指云朵在灯具上移动的速度。接受 0 到 86400 秒。为 0 时，效果会在 `duration` 内播放一次，此时你必须设置持续时间。
- **`duration`**（`integer`，可选，默认 `0`）：效果运行多长时间，以秒为单位，从 0 到 86400。为 0 时，效果会一直运行，直到你停止它。
- **`sky_type`**（`string`，可选，默认 `Clouds`）：要播放动画的天空风格。取值为 `Clouds`、`Sunrise` 或 `Sunset` 之一。
- **`cloud_saturation_min`**（`integer`，可选，默认 `50`）：`Clouds` 天空类型的最小云朵饱和度，从 0 到 255。
- **`cloud_saturation_max`**（`integer`，可选，默认 `180`）：`Clouds` 天空类型的最大云朵饱和度，从 0 到 255。
- **`palette`**（`list`，可选）：一组 1 到 6 种颜色，用于代替所选天空类型的内置颜色。每种颜色都是一个色相（0 到 360）、饱和度（0 到 100）、亮度（0 到 100）和 Kelvin（1500 到 9000）值。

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

- 天空效果需要运行固件 4 或更高版本的矩阵灯。LIFX Ceiling、Luna、Mirror、E26 Candle 和 E26 Tube 出厂即搭载该固件。仍使用固件 3 的矩阵灯（例如 E12 Candle）不支持该效果。非矩阵灯的 LIFX 灯会被跳过且不报错，因此你可以将此动作指向同时包含其他灯具的区域。但是，固件 3 的矩阵灯会导致整个动作失败，所以请将这些灯排除在目标之外。
- 你看到的细节程度取决于灯具。**云朵** 天空类型会在像素上铺开图案，因此在像素较多的灯具（如 Ceiling）上看起来最细致。在只有少量分区的灯具（如 Path）上，你仍然会得到一个蓝天以及飘过的较亮形状，只是更粗糙一些。**日出** 和 **日落** 天空类型则是随时间改变颜色，因此在任何受支持的灯具上看起来都差不多。
- 在 [开启灯光](/home-assistant/actions/light.turn_on/) 动作的 **Effect** 选项中，所有运行固件 4 或更高版本的矩阵灯都会提供天空（Sky）。
- 要在设定时间内播放一次日出或日落，请将 **速度** 设为 0，并将 **持续时间** 设为所需时长，例如 1800 表示 30 分钟。速度 0 而未设置持续时间会报错失败，因为否则效果会以默认速度运行。
- 当你按实体指定目标且其中没有 LIFX 灯时，动作会失败并显示消息 “The targets of action lifx.effect_sky include no LIFX light”。如果包含 LIFX 灯但没有矩阵灯，则会失败并显示 “The targets of action lifx.effect_sky include no LIFX matrix light”。当你改为按区域、楼层、设备或标签指定目标时，无法运行该效果的灯会被忽略，且不返回错误。
- 调色板由三种天空类型共用。它接受 1 到 6 种颜色，按以下顺序使用：
  1. 天空：**云朵** 天空类型的背景天空颜色。
  2. 夜空：**日出** 和 **日落** 天空类型下看不到太阳时天空的起始或结束颜色。
  3. 黎明天空：太阳刚出现时天空的颜色。
  4. 黎明太阳：太阳刚出现时的颜色。
  5. 全太阳：太阳覆盖整盏灯时的颜色。
  6. 最终太阳：效果结束时全太阳的颜色。
- 每种调色板颜色都是按色相、饱和度、亮度、Kelvin 顺序排列的四个数字组成的列表。饱和度或亮度为 1 或更小时会被按比例读取，因此 `0.5` 和 `50` 都表示 50%，而 `1` 表示 100%，不是 1%。
- 要停止动画，请使用 [停止效果](/home-assistant/actions/lifx.effect_stop/) 动作。灯具会恢复到效果开始前的颜色和电源状态。
- 由于效果在灯具的固件中运行，它会一直运行，直到你停止它、关闭灯具或启动其他效果。
- 你也可以通过调用 [开启灯光](/home-assistant/actions/light.turn_on/) 并将效果设为 `effect_sky`，以默认选项启动此效果。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在缓慢的日出中醒来

早上在卧室吸顶灯上启动一个 15 分钟的日出，让房间在你的闹钟响起前逐渐变亮。

- **触发器**：时间：06:15
- **动作**：LIFX: Sky effect
  - **目标**：卧室吸顶灯（`light.bedroom_ceiling`）
  - **天空类型**：日出
  - **速度**：`900` 秒

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Wake up to a sunrise on the bedroom ceiling"
  triggers:
    - trigger: time
      at: "06:15:00"
  actions:
    - action: lifx.effect_sky
      target:
        entity_id: light.bedroom_ceiling
      data:
        sky_type: Sunrise
        speed: 900
```

</details>

### 自动化：日落时在客厅播放日落效果

当太阳落下时，在半小时内于客厅吸顶灯上播放与之匹配的日落动画。

- **触发器**：日落
- **动作**：LIFX: Sky effect
  - **目标**：客厅吸顶灯（`light.living_room_ceiling`）
  - **天空类型**：日落
  - **速度**：`1800` 秒

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Run a sunset in the living room at sundown"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: lifx.effect_sky
      target:
        entity_id: light.living_room_ceiling
      data:
        sky_type: Sunset
        speed: 1800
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




- [火焰效果](/home-assistant/actions/lifx.effect_flame/)：在矩阵型 LIFX 灯（如 LIFX Tile 或 Candle）上启动基于固件的火焰效果。




- [绘制主题](/home-assistant/actions/lifx.paint_theme/)：在一个或多个 LIFX 灯上绘制提供的主题或自定义调色板。




- [停止效果](/home-assistant/actions/lifx.effect_stop/)：停止 LIFX 灯上正在运行的效果。

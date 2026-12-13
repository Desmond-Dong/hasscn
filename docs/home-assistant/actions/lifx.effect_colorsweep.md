---
title: 色彩扫掠效果
action: lifx.effect_colorsweep
domain: lifx
description: 在 LIFX Mirror 上启动基于固件的色彩扫掠（Color Sweep）效果，LIFX 应用将其作为“化妆检查”按钮动作提供。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - lifx.effect_morph
  - lifx.effect_sky
  - lifx.effect_flame
  - lifx.effect_stop
search: false
---

# 色彩扫掠效果

使用此动作在 LIFX Mirror 上启动基于固件的色彩扫掠效果。虽然 LIFX 应用没有将其列为一种效果，但它是 **FX** 按钮的出厂默认动作，应用中称之为**化妆检查**。通过此动作，你无需按下按钮即可启动它，并可以更改其运行方式。默认选项与 FX 按钮一致。Mirror 会在 30 秒内从 1500 到 6500 开尔文扫掠一次色温范围。这让你可以查看妆容在不同光线下的效果。你也可以提供自己的调色板供其扫掠。

色彩扫掠效果在 Mirror 本身上运行，因此即使 Home Assistant 重启它也会继续运行。要提前停止它，请使用[停止效果](/home-assistant/actions/lifx.effect_stop/)。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中启动色彩扫掠效果：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择**色彩扫掠效果**。
6. 选择你要控制的对象。在**按目标**下（参见[目标](#targets)），选择你的 LIFX Mirror 或其所在区域（如浴室或卧室）。你也可以选择楼层、设备、特定实体或标签。
7. _可选_：设置**速度**以控制每次扫掠所需的时间，设置**持续时间**以控制效果运行的时间，设置**调色板**以选择其扫掠的颜色。
8. 选择**保存**。

### UI 中的选项

- **`Speed`**（可选）：扫掠一遍调色板所需的时间（秒）。选择 0 到 25 之间的整数。为 0（默认值）时，Mirror 会在整个持续时间内扫掠一次，此时持续时间必须大于 0。
- **`Duration`**（可选）：效果运行的时间（秒）。选择 0 到 3600 之间的整数。默认为 30 秒。为 0 时，效果会一直运行直到你停止它，这需要**速度**大于 0。
- **`Palette`**（可选）：要扫掠的 2 到 16 种颜色的列表，每种颜色以色相（0-360）、饱和度（0-100）、亮度（0-100）和开尔文（1500-9000）表示。默认为 1500 开尔文和 6500 开尔文下的全亮度白色，即扫掠整个色温范围。
- **`Power on`**（可选）：关闭此项可保持当前处于关闭状态的 Mirror 不被打开。默认开启。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `lifx.effect_colorsweep`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lifx.effect_colorsweep
  target:
    entity_id: light.bathroom_mirror
  data:
    duration: 60
```

</details>

这会让浴室 Mirror 在一分钟内扫掠一次色温范围。

### YAML 中的选项

- **`speed`**（`integer`，可选，默认 `0`）：扫掠一遍调色板所需的时间（秒）。接受 0 到 25 之间的整数。为 0 时，Mirror 会在整个持续时间内扫掠一次，此时持续时间必须大于 0。
- **`duration`**（`integer`，可选，默认 `30`）：效果运行的时间（秒）。接受 0 到 3600 之间的整数。为 0 时，效果会一直运行直到你停止它，这需要 `speed` 大于 0。
- **`palette`**（`list`，可选，默认 `[[0, 0, 100, 1500], [0, 0, 100, 6500]]`）：要扫掠的 2 到 16 种颜色的列表，每种颜色为 `[hue, saturation, brightness, kelvin]`，其中色相为 0 到 360，饱和度和亮度为 0 到 100，开尔文为 1500 到 9000。
- **`power_on`**（`boolean`，可选，默认 `true`）：设置为 false 可保持当前处于关闭状态的 Mirror 不被打开。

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

## 了解更多

- 只有 LIFX Mirror 会运行色彩扫掠效果。如果你的目标还包含其他 LIFX 灯，这些灯将被跳过，动作的其余部分仍会运行。
- 当你按实体指定灯为目标且其中没有 LIFX 灯时，动作会失败并显示消息“动作 lifx.effect_colorsweep 的目标不包含 LIFX 灯”。如果其中包含 LIFX 灯但没有 Mirror，则会失败并显示“动作 lifx.effect_colorsweep 的目标不包含 LIFX Mirror”。当你改为指定区域、楼层、设备或标签为目标时，效果无法运行的灯将被忽略，且不会返回错误。
- 在默认**速度**为 0 的情况下，Mirror 会在整个**持续时间**内扫掠一遍调色板。将**速度**设置为大于 0 则会改为重复扫掠，每次扫掠耗时相应的秒数，直到持续时间结束。速度为 0 且持续时间为 0 会因错误而失败，否则效果将以默认速度运行。
- **打开电源**默认开启，因此处于关闭状态的 Mirror 会在效果开始前被打开。
- 要在持续时间结束前停止效果，请使用[停止效果](/home-assistant/actions/lifx.effect_stop/)。
- 你也可以通过调用[打开灯](/home-assistant/actions/light.turn_on/)并将效果设置为 `effect_colorsweep`，以默认选项启动此效果。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 脚本：在不同光线下检查妆容

让浴室 Mirror 缓慢扫掠色温范围，以便查看妆容在暖光和冷色日光下的效果。

- **动作**：色彩扫掠效果
  - **目标**：浴室 Mirror（`light.bathroom_mirror`）

<details>
<summary>示例 YAML 配置</summary>

```yaml
script: |
  alias: "Makeup check"
  sequence:
    - action: lifx.effect_colorsweep
      target:
        entity_id: light.bathroom_mirror
      data:
        duration: 90
```

</details>

### 自动化：扫掠派对色彩

当派对场景被打开时，让 Mirror 扫掠一组明亮的颜色。每次扫掠耗时五秒，扫掠会重复进行直到效果被停止。

- **触发器**：派对场景被激活
- **动作**：色彩扫掠效果
  - **目标**：走廊 Mirror（`light.hallway_mirror`）

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Party colors on the Mirror"
  triggers:
    - trigger: state
      entity_id: scene.party
  actions:
    - action: lifx.effect_colorsweep
      target:
        entity_id: light.hallway_mirror
      data:
        speed: 5
        duration: 0
        palette:
          - [0, 100, 100, 3500]
          - [120, 100, 100, 3500]
          - [240, 100, 100, 3500]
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




- [火焰效果](/home-assistant/actions/lifx.effect_flame/)：在矩阵型 LIFX 灯（如 LIFX Tile 或 Candle）上启动基于固件的火焰效果。




- [停止效果](/home-assistant/actions/lifx.effect_stop/)：停止 LIFX 灯上正在运行的效果。

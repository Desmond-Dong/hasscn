---
title: Morph 效果
action: lifx.effect_morph
domain: lifx
description: 在矩阵式 LIFX 灯（如 LIFX Tile 或 Candle）上启动基于固件的 Morph 效果。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - lifx.effect_flame
  - lifx.effect_sky
  - lifx.paint_theme
  - lifx.effect_stop
search: false
---

# Morph 效果

使用此动作在矩阵式 LIFX 灯（如 LIFX Tile 或 Candle）上启动基于固件的 Morph 效果。该效果会让柔和的色块在灯上缓缓漂移，因此非常适合作为客厅、家庭办公室或派对的氛围照明。

您可以通过以下两种方式之一选择颜色：从[预定义主题](/home-assistant/integrations/lifx/#themes)中选择一个，或者提供您自己的 2 到 16 种颜色的调色板。两者不能同时使用。Morph 效果在灯本身上运行，因此即使 Home Assistant 重启，效果也会继续。要停止效果，请使用[停止效果](/home-assistant/actions/lifx.effect_stop/)。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中启动 Morph 效果：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **LIFX: Morph effect**。
6. 选择您要控制的对象。在**按目标**下（参见[目标](#targets)），选择您的 LIFX 灯所在的区域（例如客厅或卧室）。您也可以选择楼层、设备、特定实体或标签。
7. 在**主题**中选择一个值，或者在**调色板**中填入您自己的颜色。使用**速度**控制颜色漂移的快慢。
8. 选择**保存**。

### UI 中的选项

- **`Speed`**（可选）：一次完整动画循环所需的时长（以秒为单位）。请选择 1 到 25 之间的整数。默认为 3 秒。
- **`Palette`**（可选）：您自己的 2 到 16 种颜色的列表，每种颜色由色相（0 到 360）、饱和度（0 到 100）、亮度（0 到 100）和 Kelvin（1500 到 9000）定义。请使用此项代替主题，而不是与主题同时使用。
- **`Theme`**（可选）：用于该效果的预定义颜色主题。请使用此项代替调色板，而不是与调色板同时使用。如果两者都留空，则使用 `exciting` 主题。
- **`Power on`**（可选）：关闭此项可保持当前处于关闭状态的灯不被打开。默认开启。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `lifx.effect_morph`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lifx.effect_morph
  target:
    entity_id: light.living_room_tiles
  data:
    theme: tropical
    speed: 5
```

</details>

这会让 `tropical` 主题的颜色在客厅灯砖上漂移，一次完整循环需要五秒钟。

### YAML 中的选项

- **`speed`**（`integer`，可选，默认 `3`）：一次完整动画循环所需的时长（以秒为单位）。接受 1 到 25 之间的整数。
- **`palette`**（`list`，可选）：您自己的 2 到 16 种颜色的列表，每种颜色由色相（0 到 360）、饱和度（0 到 100）、亮度（0 到 100）和 Kelvin（1500 到 9000）定义。不能与主题同时使用。
- **`theme`**（`string`，可选，默认 `exciting`）：用于该效果的预定义颜色主题。不能与调色板同时使用。如果两者都未提供，则使用 `exciting` 主题。
- **`power_on`**（`boolean`，可选，默认 `true`）：设置为 false 可保持当前处于关闭状态的灯不被打开。

## 可用主题

LIFX 集成页面的[主题](/home-assistant/integrations/lifx/#themes)部分按类别列出了所有主题，以及已重命名和已停用的主题及其替代主题。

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

- 只有矩阵式灯才能运行 Morph 效果，即 LIFX Tile、Candle、Path、Spot、Tube、Luna、Mirror 和 Ceiling。如果您的目标还包含其他 LIFX 灯，这些灯将被跳过，动作的其余部分仍会运行。
- 当您按实体指定灯的目标，而其中没有 LIFX 灯时，动作会失败并显示消息 "The targets of action lifx.effect_morph include no LIFX light"。如果其中包含 LIFX 灯但没有矩阵式灯，则会失败并显示 "The targets of action lifx.effect_morph include no LIFX matrix light"。当您改为指定区域、楼层、设备或标签作为目标时，无法运行该效果的灯将被忽略，且不会返回错误。
- **调色板**和**主题**互斥。同时设置两者会被拒绝。如果两者都未设置，则使用 `exciting` 主题。
- 调色板中的每种颜色是按色相、饱和度、亮度、Kelvin 顺序排列的四个数字组成的列表。调色板至少需要 2 种颜色，最多 16 种颜色。饱和度或亮度小于等于 1 的值会被视为分数，因此 `0.5` 和 `50` 都表示 50%，而 `1` 表示 100%，而不是 1%。
- **打开电源**默认开启，因此处于关闭状态的灯会在效果开始前被打开。
- 要停止动画，请使用[停止效果](/home-assistant/actions/lifx.effect_stop/)。
- 当 Morph 使用某个主题运行时，灯的**主题**选择器会显示该主题。当 Morph 停止时，它会变为未知。
- 您也可以通过调用[打开灯](/home-assistant/actions/light.turn_on/)并将效果设置为 `effect_morph`，以默认选项启动此效果。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：日出时轻松开启一天

在日出时，使用您自己的琥珀色和金色调色板，在卧室灯砖上启动缓慢、温暖的 Morph 效果。

- **触发器**：日出
- **动作**：LIFX: Morph effect
  - **目标**：卧室灯砖（`light.bedroom_tiles`）
  - **速度**：`20` 秒
  - **调色板**：`[[40, 80, 60, 3500], [25, 90, 45, 2700], [55, 60, 70, 4000]]`

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Sunrise morph in the bedroom"
  triggers:
    - trigger: sun.sunrise
  actions:
    - action: lifx.effect_morph
      target:
        entity_id: light.bedroom_tiles
      data:
        speed: 20
        palette:
          - [40, 80, 60, 3500]
          - [25, 90, 45, 2700]
          - [55, 60, 70, 4000]
```

</details>

### 自动化：门铃响起时显示色彩爆发

当有人按门铃时，在走廊灯砖上运行快速、多彩的 Morph 效果 30 秒，然后停止它。

- **触发器**：状态改变
  - **实体**：门铃传感器
  - **到**：开启
- **动作**：LIFX: Morph effect
  - **目标**：走廊灯砖（`light.hallway_tiles`）
- **动作**：LIFX: Stop effect
  - **目标**：走廊灯砖（`light.hallway_tiles`）

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Doorbell color burst"
  triggers:
    - trigger: state
      entity_id: binary_sensor.doorbell
      to: "on"
  actions:
    - action: lifx.effect_morph
      target:
        entity_id: light.hallway_tiles
      data:
        speed: 1
        theme: party
    - delay:
        seconds: 30
    - action: lifx.effect_stop
      target:
        entity_id: light.hallway_tiles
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



- [火焰效果](/home-assistant/actions/lifx.effect_flame/)：在矩阵型 LIFX 灯（如 LIFX Tile 或 Candle）上启动基于固件的火焰效果。




- [天空效果](/home-assistant/actions/lifx.effect_sky/)：启动一个基于固件的效果，在 LIFX Ceiling、Luna、Mirror、E26 Candle 或 E26 Tube 上播放动态天空场景。




- [绘制主题](/home-assistant/actions/lifx.paint_theme/)：在一个或多个 LIFX 灯上绘制提供的主题或自定义调色板。




- [停止效果](/home-assistant/actions/lifx.effect_stop/)：停止 LIFX 灯上正在运行的效果。

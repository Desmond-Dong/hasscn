---
title: 绘制主题
action: lifx.paint_theme
domain: lifx
description: 在一个或多个 LIFX 灯上绘制提供的主题或自定义调色板。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - lifx.effect_morph
  - lifx.effect_move
  - lifx.set_state
  - lifx.effect_stop
search: false
---

# 绘制主题

使用此动作可在一步中向一个或多个 LIFX 灯绘制一组颜色。你可以选择一种[预定义主题](/home-assistant/integrations/lifx/#themes)，或提供你自己包含 2 到 16 种颜色的调色板。与效果动作不同，它会绘制静态的颜色排列，灯光会保持该排列，直到其他操作改变它们。

这非常适合营造房间氛围、为节日装饰，或让一组灯光呈现协调的外观，而无需为每盏灯单独选择颜色。具有多个区域的灯，例如 LIFX Z、Lightstrip、Beam、Tile 和 Candle，最能展现主题，因为颜色会分布到灯光的各个区域。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本绘制主题：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **LIFX：绘制主题**。
6. 选择要控制的对象。在 **按目标**（参见[目标](#targets)）下，选择 LIFX 灯光所在的区域（例如客厅或卧室）。你也可以选择楼层、设备、特定实体或标签。
7. 在 **主题** 中选择一个值，或在 **调色板** 中填入你自己的颜色。使用 **过渡** 控制变化所需的时间。
8. 选择 **保存**。

### UI 中的选项

- **`调色板`**（可选）：你自己提供的 2 到 16 种颜色列表，用于绘制到目标灯光上，每种颜色均以色相（0 到 360）、饱和度（0 到 100）、亮度（0 到 100）和 Kelvin（1500 到 9000）定义。请使用此项代替主题，而不要与主题同时使用。
- **`主题`**（可选）：要绘制的预定义颜色主题。请使用此项代替调色板，而不要与调色板同时使用。默认为 `exciting`。
- **`过渡`**（可选）：变化所需的时间，以秒为单位。接受 0 到 3600 之间的整数，默认为 1。
- **`打开电源`**（可选）：在绘制主题之前打开灯光。默认开启。关闭此项可让已经关闭的灯光保持原状。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `lifx.paint_theme`。基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lifx.paint_theme
  target:
    entity_id: light.living_room
  data:
    theme: halloween
    transition: 2
```

</details>

这会在两秒内将 `halloween` 主题绘制到客厅灯光上。

### YAML 中的选项

- **`palette`**（`list`，可选）：你自己提供的 2 到 16 种颜色列表，用于绘制到目标灯光上，每种颜色均以色相（0 到 360）、饱和度（0 到 100）、亮度（0 到 100）和 Kelvin（1500 到 9000）定义。不能与主题组合使用。
- **`theme`**（`string`，可选，默认 `exciting`）：要绘制的预定义颜色主题。不能与调色板组合使用。如果两者都未提供，则使用 `exciting` 主题。
- **`transition`**（`integer`，可选，默认 `1`）：变化所需的时间，以秒为单位。接受 0 到 3600 之间的整数。
- **`power_on`**（`boolean`，可选，默认 `true`）：在绘制主题之前打开灯光。设置为 `false` 可让已经关闭的灯光保持原状。

## 可用主题

LIFX 集成页面的[主题](/home-assistant/integrations/lifx/#themes)部分按类别列出了所有主题，以及已重命名和已停用的主题及其替代项。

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

- 此动作适用于所有 LIFX 灯，而不仅仅是支持固件效果的灯。当你按实体定位灯光且其中没有 LIFX 灯时，该动作会失败并显示消息 "The targets of action lifx.paint_theme include no LIFX light"。当你定位的区域、楼层、设备或标签中不包含 LIFX 灯时，不会发生任何事，也不会返回错误。
- **调色板** 和 **主题** 互斥。同时设置两者会被拒绝。如果两者都未设置，则使用 `exciting` 主题。
- 每个调色板颜色都是一个包含四个数字的列表，顺序为色相、饱和度、亮度、Kelvin。调色板至少需要 2 种、最多 16 种颜色。饱和度或亮度小于等于 1 时会被视为小数比例，因此 `0.5` 和 `50` 都表示 50%，而 `1` 表示 100%，不是 1%。
- 绘制主题不是动画，因此之后没有需要停止的内容。要首先清除正在运行的固件效果，请使用[停止效果](/home-assistant/actions/lifx.effect_stop/)动作。
- 每次绘制都会随机排列颜色，即使你再次绘制同一主题也是如此。如果你使用较长的过渡反复重绘同一主题，灯光会缓慢地从一个排列漂移到下一个排列，看起来像在播放动画。颜色发送后该动作会立即返回，因此请等待过渡完成后再进行下一次绘制。有关示例，请参阅[傍晚时让主题缓慢漂移](#automation-slowly-drift-through-a-theme-in-the-evening)。
- 在多区域和矩阵灯上，只要灯光仍显示该主题，**主题**选择器就会显示此动作绘制的主题。自定义调色板会使其显示为未知。
- 相同的主题也可在[移动效果](/home-assistant/actions/lifx.effect_move/)和[变形效果](/home-assistant/actions/lifx.effect_morph/)中使用，并可从设备页面上的主题选择器中使用。要像 LIFX 应用那样布置主题，请使用[设置氛围](/home-assistant/actions/lifx.set_mood/)动作。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：日落时在客厅绘制暖色主题

日落时，让客厅灯光在十秒内逐渐过渡到 `warming` 主题，使房间自行切换到夜晚氛围。

- **触发器**：日落
- **动作**：LIFX：绘制主题
  - **目标**：客厅（`light.living_room`）
  - **主题**：Warming
  - **过渡**：`10` 秒

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Paint a warm theme in the living room at sunset"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: lifx.paint_theme
      target:
        entity_id: light.living_room
      data:
        theme: warming
        transition: 10
```

</details>

### 自动化：用自定义调色板欢迎某人回家

当有人到家时，在走廊灯光上绘制你自己提供的双色调色板，并向你的手机发送通知。

- **触发器**：进入地理位置区域
  - **目标**：我
  - **地理位置区域**：家
- **动作**：LIFX：绘制主题
  - **目标**：走廊（`light.hallway`）
  - **调色板**：`[[30, 70, 80, 3000], [200, 60, 60, 4000]]`
  - **过渡**：`3` 秒
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Welcome home lighting in the hallway"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.me
      options:
        zone: zone.home
  actions:
    - action: lifx.paint_theme
      target:
        entity_id: light.hallway
      data:
        palette:
          - [30, 70, 80, 3000]
          - [200, 60, 60, 4000]
        transition: 3
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Welcome home. The hallway lights are on.
```

</details>

### 自动化：傍晚时让主题缓慢漂移

日落时，每隔一分钟在客厅灯带上重绘 `tranquil` 主题，并使用一分钟的过渡，直到灯带被关闭。每次绘制都会以不同方式排列颜色，因此灯带会缓慢地从一个排列漂移到下一个排列。

- **触发器**：日落
- **动作**：在灯带开启期间重复
  - **动作**：绘制主题
    - **目标**：客厅灯带（`light.living_room_strip`）
    - **主题**：tranquil
    - **过渡**：60
  - **动作**：延迟 60 秒

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Drift through a theme on the living room strip"
  triggers:
    - trigger: sun.sunset
  actions:
    - repeat:
        while:
          - condition: state
            entity_id: light.living_room_strip
            state: "on"
        sequence:
          - action: lifx.paint_theme
            target:
              entity_id: light.living_room_strip
            data:
              theme: tranquil
              transition: 60
              power_on: false
          - delay:
              seconds: 60
```

</details>

将**打开电源**设置为 `false` 意味着在有人关闭灯带后，循环不会再将灯带打开，而下一次检查会结束循环。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::













## 相关动作

探索相关动作：



- [Morph 效果](/home-assistant/actions/lifx.effect_morph/)：在矩阵式 LIFX 灯（如 LIFX Tile 或 Candle）上启动基于固件的 Morph 效果。




- [Move 效果](/home-assistant/actions/lifx.effect_move/)：在多区域 LIFX 灯（如 LIFX Z、Lightstrip 或 Beam）上启动基于固件的 Move 效果。




- [设置状态](/home-assistant/actions/lifx.set_state/)：一步更改 LIFX 灯的颜色、亮度和电源状态。




- [停止效果](/home-assistant/actions/lifx.effect_stop/)：停止 LIFX 灯上正在运行的效果。

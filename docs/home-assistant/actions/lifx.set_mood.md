---
title: 设置氛围
action: lifx.set_mood
domain: lifx
description: 通过以 LIFX 应用的方式应用一个氛围（Mood），为一只或多只 LIFX 灯设置氛围。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - lifx.paint_theme
  - lifx.effect_morph
  - lifx.effect_move
  - lifx.effect_stop
search: false
---

# 设置氛围

使用此动作将 LIFX 应用的某个氛围（Mood）应用到一只或多只 LIFX 灯上。氛围是一组命名的颜色，此动作会按照 LIFX 应用的方式将它们布置到每种灯上。灯会保持当前的亮度，因此氛围只会改变房间的颜色，而不会让房间变亮或变暗。

当你在一次调用中针对多只灯时，它们会被视为一个组，就像在 LIFX 应用中一样。单色灯泡会共同分享氛围中的颜色，而不是每只灯随机挑选一种颜色。只有当所有目标灯都处于关闭状态时，才会将它们打开。

如果你想要 Home Assistant 自己的主题布置方式，包括过渡效果以及是否打开灯的选项，请使用[绘制主题](/home-assistant/actions/lifx.paint_theme/)动作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中应用一个氛围：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Set mood**。
6. 选择你想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择你的 LIFX 灯所在的区域（例如客厅或卧室）。你也可以选择楼层、设备、特定实体或标签。
7. 在 **Mood** 中选择一个值。
8. 选择 **Save**。

### 界面中的选项

- **`Mood`**（必需）：要应用的氛围。列表会按类别和名称显示每个氛围，例如 **Moods > Dream**。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `lifx.set_mood`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lifx.set_mood
  target:
    entity_id: light.living_room
  data:
    mood: dream
```

</details>

这会将 `dream` 氛围应用到客厅的灯上。

### YAML 中的选项

- **`mood`**（`string`，必需）：要应用的氛围。接受任何[可用主题](/home-assistant/integrations/lifx/#themes)，包括已重命名的主题，此时会应用它所对应的氛围。

## 可用氛围

集成所知的每个主题都可以作为氛围应用。LIFX 集成页面的[主题](/home-assistant/integrations/lifx/#themes)部分按类别列出了它们。**Moods** 类别包含 LIFX 应用在 Moods 下显示的那些氛围。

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

## 需要了解的信息

- 此动作适用于所有 LIFX 彩色灯。仅白色的灯会被跳过。当你按实体针对灯进行操作，而其中没有 LIFX 灯时，动作会失败并显示消息 "The targets of action lifx.set_mood include no LIFX light"。当你针对的某个区域、楼层、设备或标签中不包含 LIFX 灯时，则什么都不会发生，也不会返回错误。
- 氛围总是覆盖整只灯。LIFX Ceiling 或 Mirror 的独立上射灯、下射灯、前灯和后灯实体无法被单独针对：请改为针对灯本身。
- 在多区域和矩阵灯上，**Mood** 选择器会在之后显示该氛围，只要灯仍在显示它。对灯的任何更改（包括亮度更改）都会将其清除。
- 应用氛围会绘制一组静态的颜色，因此通常之后无需停止任何内容。例外情况是灯已经在运行动画化氛围的效果，就像 LIFX 应用那样：
  - 在运行[移动效果](/home-assistant/actions/lifx.effect_move/)的多区域灯上，氛围会被绘制，并且移动效果会继续使用它，以 LIFX 应用的速度向前移动。在移动效果运行期间，**Mood** 选择器显示为未知。
  - 在运行[变形效果](/home-assistant/actions/lifx.effect_morph/)的矩阵灯上，氛围会按照 LIFX 应用的方式进行动画化，并且 **Mood** 选择器会显示该氛围。
  - 要停止动画，请使用[停止效果](/home-assistant/actions/lifx.effect_stop/)动作。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：日落时在客厅应用氛围

当太阳落山时，将 `warming` 氛围应用到客厅的灯上，让房间在保持现有亮度的情况下切换到夜晚的外观。

- **触发器**：日落
- **动作**：Set mood
  - **目标**：客厅（`light.living_room`）
  - **Mood**：Moods > Warming

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Apply a warm Mood in the living room at sunset"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: lifx.set_mood
      target:
        entity_id: light.living_room
      data:
        mood: warming
```

</details>

### 自动化：就寝时让卧室安静下来

在 21:30，将 `sleepy` 氛围应用到卧室中的所有 LIFX 灯。床头灯泡和灯带被视为一个组，因此灯泡会共同分享氛围中的颜色，而不是每只灯都显示相同的颜色。

- **触发器**：时间
  - **At**：21:30
- **动作**：Set mood
  - **目标**：卧室区域
  - **Mood**：Moods > Sleepy

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Apply a sleepy Mood in the bedroom at bedtime"
  triggers:
    - trigger: time
      at: "21:30:00"
  actions:
    - action: lifx.set_mood
      target:
        area_id: bedroom
      data:
        mood: sleepy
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




- [Morph 效果](/home-assistant/actions/lifx.effect_morph/)：在矩阵式 LIFX 灯（如 LIFX Tile 或 Candle）上启动基于固件的 Morph 效果。




- [Move 效果](/home-assistant/actions/lifx.effect_move/)：在多区域 LIFX 灯（如 LIFX Z、Lightstrip 或 Beam）上启动基于固件的 Move 效果。




- [停止效果](/home-assistant/actions/lifx.effect_stop/)：停止 LIFX 灯上正在运行的效果。

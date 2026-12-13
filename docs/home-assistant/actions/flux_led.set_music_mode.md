---
title: 设置音乐模式
action: flux_led.set_music_mode
domain: flux_led
description: 在带有内置麦克风的 Magic Home 灯上配置音乐模式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - flux_led.set_custom_effect
  - flux_led.set_zones
search: false
---

# 设置音乐模式

**Magic Home: 设置音乐模式**动作可在带有内置麦克风的 Magic Home 灯上开启音乐模式，使灯光随声音变化。该功能支持 Controller RGB with MIC (0x08)、Addressable v2 (0xA2) 和 Addressable v3 (0xA3) 设备。

您可以调节麦克风的灵敏度、设置亮度，并选择该效果使用的前景色和背景色。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中设置音乐模式：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在创建新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Magic Home: 设置音乐模式**。
6. 在**目标**下，选择要应用音乐模式的灯。
7. 设置您想要更改的选项。
8. 选择**保存**。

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

### 用户界面中的选项

- **`Sensitivity`**（可选）：麦克风灵敏度，范围为 1 到 100。
- **`Brightness`**（可选）：灯光亮度，范围为 1 到 100。
- **`Light screen`**（可选）：用于二维像素的灯屏模式。仅限可寻址（Addressable）型号。
- **`Effect`**（可选）：要使用的效果。可寻址型号为 1 到 16，RGB with MIC 型号为 0 到 3。
- **`Foreground color`**（可选）：前景 RGB 颜色。
- **`Background color`**（可选）：背景 RGB 颜色。仅限可寻址型号。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `flux_led.set_music_mode`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: flux_led.set_music_mode
  target:
    entity_id: light.addressable_v3_8e2f7f
  data:
    sensitivity: 100
    brightness: 100
    effect: 2
    foreground_color: [255, 0, 0]
    background_color: [0, 255, 0]
```

</details>

### YAML 中的选项

- **`sensitivity`**（`integer`，可选）：麦克风灵敏度，范围为 1 到 100。
- **`brightness`**（`integer`，可选）：灯光亮度，范围为 1 到 100。
- **`light_screen`**（`boolean`，可选，默认 `false`）：用于二维像素的灯屏模式。仅限可寻址型号。
- **`effect`**（`integer`，可选）：要使用的效果。可寻址型号为 1 到 16，RGB with MIC 型号为 0 到 3。
- **`foreground_color`**（`list`，可选）：前景 RGB 颜色。
- **`background_color`**（`list`，可选）：背景 RGB 颜色。仅限可寻址型号。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：派对场景触发时以适中灵敏度激活音乐模式

当派对场景被激活时，以适中的灵敏度和亮度启用音乐模式，而不是全功率运行，这样灯光可以随音乐变化，而不会整晚都以最大功耗运行。

- **触发器**：状态改变
  - **实体**：派对场景
- **动作**：Magic Home: 设置音乐模式

<details>
<summary>使用适度设置激活音乐模式的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Enable music mode at moderate power when party scene activates"
  triggers:
  - trigger: state
    entity_id: scene.party
  actions:
  - action: flux_led.set_music_mode
    target:
      entity_id: light.addressable_v3_living_room
    data:
      sensitivity: 60
      brightness: 50
      effect: 2
      light_screen: false
      foreground_color: [0, 100, 255]
      background_color: [0, 0, 0]
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [设置自定义效果](/home-assistant/actions/flux_led.set_custom_effect/)：在 Magic Home 灯上设置自定义灯光效果。




- [设置区域](/home-assistant/actions/flux_led.set_zones/)：为可寻址 v3 控制器设置灯带区域。

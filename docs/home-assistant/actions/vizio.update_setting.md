---
title: 更新设置
action: vizio.update_setting
domain: vizio
description: 更新 VIZIO SmartCast 设备上某个设置的值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 更新设置

使用此动作更新 VIZIO SmartCast 设备上的设置。您需要知道要更改的设置的类型和名称。

您可以在 SmartCast 应用中、您设备的设备设置下找到这些信息。设置类型是您选择的第一个菜单项的小写形式，例如 `display`、`audio` 或 `system`。设置名称是您在应用中看到的名称，转为小写并将空格替换为下划线，因此 "AV delay" 变为 `av_delay`。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中更新设置：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **VIZIO SmartCast: Update setting**。
6. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您的 VIZIO 媒体播放器实体。
7. 输入 **设置类型**、**设置名称** 和 **新值**。
8. 选择 **保存**。

### UI 中的选项

- **`Setting type`**（必需）：要更改的设置类型，例如 audio、display 或 system。
- **`Setting name`**（必需）：要更改的设置名称，例如 eq。
- **`New value`**（必需）：设置的新值。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `vizio.update_setting`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: vizio.update_setting
  target:
    entity_id: media_player.vizio_smartcast
  data:
    setting_type: audio
    setting_name: eq
    new_value: Music
```

</details>

这会将音频均衡器预设设置为 "Music"。

### YAML 中的选项

- **`setting_type`**（`string`，必需）：要更改的设置类型，例如 `audio`、`display` 或 `system`。
- **`setting_name`**（`string`，必需）：要更改的设置名称，例如 `eq`。
- **`new_value`**（`string`，必需）：设置的新值。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 media_player 实体 运行动作。

- **实体**：一个特定的 media_player 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 media_player 实体。
- **区域**：某个房间或区域中的所有 media_player 实体。
- **楼层**：某个楼层上的所有 media_player 实体。
- **标签**：共享某个标签的所有 media_player 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 media_player 实体。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：电影开始时切换均衡器

此自动化在 VIZIO 媒体播放器开始播放时，将电视的音频均衡器切换到 "Movie" 预设，为电影带来更好的音效。

- **触发器**：状态改变
  - **实体**：Vizio smartcast media player
  - **到**：Playing
- **动作**：VIZIO SmartCast: Update setting

<details>
<summary>播放时切换均衡器的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "VIZIO movie equalizer"
  triggers:
    - trigger: state
      entity_id: media_player.vizio_smartcast
      to: "playing"
  actions:
    - action: vizio.update_setting
      target:
        entity_id: media_player.vizio_smartcast
      data:
        setting_type: audio
        setting_name: eq
        new_value: Movie
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

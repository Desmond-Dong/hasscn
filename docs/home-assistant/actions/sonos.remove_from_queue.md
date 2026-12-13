---
title: 从队列中移除
action: sonos.remove_from_queue
domain: sonos
description: 从 Sonos 扬声器的队列中移除一个项目。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - sonos.get_queue
  - sonos.play_queue
search: false
---

# 从队列中移除

使用此动作可以按位置从 Sonos 扬声器的队列中移除一个项目。这对于清除不再想听的曲目非常方便，例如在歌曲播放完毕后立即将其移除。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中从 Sonos 队列移除一个项目：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您想要从中移除项目的 Sonos 扬声器。您也可以选择一个区域、设备或标签。
6. 在该目标显示的动作中，在 **Sonos** 下，选择 **Remove from queue**。
7. 设置要移除的 **Queue position**。
8. 选择 **Save**。

### 界面中的选项

- **`Queue position`**（可选）：队列中要移除的位置。第一个项目为 0。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `sonos.remove_from_queue`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: sonos.remove_from_queue
  target:
    entity_id: media_player.living_room
  data:
    queue_position: 3
```

</details>

### YAML 中的选项

- **`queue_position`**（`integer`，可选）：队列中要移除的位置。第一个项目为 0。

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

## 了解更多

- 当目标是分组时，请使用协调器（coordinator）扬声器。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：歌曲播放完毕后立即从队列中移除

此自动化会在每首歌曲播放完毕后立即将其从队列中移除，这样队列会随着您的收听逐渐清空：

```yaml
alias: "Remove last played song from queue"
triggers:
  - trigger: state
    entity_id: media_player.kitchen
  - trigger: state
    entity_id: media_player.bathroom
  - trigger: state
    entity_id: media_player.move
conditions:
  # Only act on the coordinator speaker
  - "{{ state_attr(trigger.entity_id, 'group_members')[0] == trigger.entity_id }}"
  # Only when moving from one queue position to another
  - >-
    {{
      'queue_position' in trigger.from_state.attributes
      and 'queue_position' in trigger.to_state.attributes
    }}
  # Only when moving forward in the queue
  - >-
    {{
      trigger.from_state.attributes.queue_position
      < trigger.to_state.attributes.queue_position
    }}
actions:
  - action: sonos.remove_from_queue
    target:
      entity_id: "{{ trigger.entity_id }}"
    data:
      queue_position: "{{ trigger.from_state.attributes.queue_position }}"
```

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [获取队列](/home-assistant/actions/sonos.get_queue/)：返回 Sonos 扬声器队列的内容。




- [播放队列](/home-assistant/actions/sonos.play_queue/)：开始播放 Sonos 队列，可选择从特定位置开始。

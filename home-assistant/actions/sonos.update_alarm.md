> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 更新闹钟

使用此动作（action）更新现有 Sonos 闹钟的时间、音量或其他设置。闹钟本身在 Sonos 应用中创建，此动作用于更改其设置，例如调整唤醒时间，或通过自动化（automation）开启或关闭闹钟。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要通过自动化或脚本更新 Sonos 闹钟：

1. 前往 [![Open 设置 > 自动化与场景 in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你在设置新的自动化，请在 **当** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择带有要更新闹钟的 Sonos 扬声器。你也可以选择区域（area）、设备（device）或标签（label）。
6. 在该目标显示的动作中，在 **Sonos** 下，选择 **更新闹钟**。
7. 设置 **闹钟 ID** 以及要更改的设置。
8. 选择 **保存**。

### 界面中的选项

- **`Alarm ID`**：要更新的闹钟 ID，与 Sonos 使用的 ID 相同。
- **`Time`**（可选）：闹钟的新时间。
- **`Volume`**（可选）：闹钟音量级别，介于 0 和 1 之间。
- **`Alarm enabled`**（可选）：闹钟是否启用。
- **`Include linked zones`**（可选）：闹钟是否也在已分组的扬声器上播放。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md) 和 [脚本](/home-assistant/docs/script/index.md)。

在 YAML 中，此动作引用为 `sonos.update_alarm`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: sonos.update_alarm
  target:
    entity_id: media_player.bedroom
  data:
    alarm_id: 1
    time: "07:00:00"
    volume: 0.3
    enabled: true
```

</details>

### YAML 中的选项

- **`alarm_id`**（`integer`，必需）：要更新的闹钟 ID，与 Sonos 使用的 ID 相同。
- **`time`**（`time`，可选）：闹钟的新时间。
- **`volume`**（`float`，可选）：闹钟音量级别，介于 0 和 1 之间。
- **`enabled`**（`boolean`，可选，默认 `true`）：闹钟是否启用。
- **`include_linked_zones`**（`boolean`，可选，默认 `false`）：闹钟是否也在已分组的扬声器上播放。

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

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，你可以排除某个区域中的一个 media_player 实体。

## 温馨提示

- 你可以通过查看闹钟传感器或 Sonos 应用来找到闹钟 ID。每个闹钟在你删除之前都保持相同的 ID。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

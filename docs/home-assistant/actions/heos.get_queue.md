---
title: 获取播放队列
action: heos.get_queue
domain: heos
response: required
description: 获取 HEOS 媒体播放器的播放队列。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - heos.move_queue_item
  - heos.remove_from_queue
search: false
---

# 获取播放队列

使用此动作读取 HEOS 媒体播放器的播放队列。它会返回当前排队的项目，你可以用它来查看已排队的曲目，或找到 [移动队列项目](/home-assistant/actions/heos.move_queue_item/) 和 [从队列中移除](/home-assistant/actions/heos.remove_from_queue/) 动作所需的队列 ID。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取队列：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你要控制的对象。在 **按目标** 下（参见 [目标](#targets)），选择你要读取的 HEOS 媒体播放器。
6. 在该目标显示的动作中，在 **Denon HEOS** 下，选择 **获取队列**。
7. 选择 **保存**。

### 界面中的选项

此动作在界面中没有额外选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `heos.get_queue`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: heos.get_queue
  target:
    entity_id: media_player.office
  response_variable: queue
```

</details>

这会将 `media_player.office` 的播放队列存储在 `queue` 中。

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

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应以每个目标播放器的实体 ID 为键。对于每个播放器，`queue` 列表包含排队的项目，每个项目具有以下字段：

- `queue_id`：项目在队列中的位置，从 1 开始。
- `song`：曲目的标题。
- `album`：曲目所属的专辑。
- `artist`：曲目的艺术家。
- `image_url`：封面图片的链接。
- `media_id`：曲目的 HEOS 标识符。
- `album_id`：专辑的 HEOS 标识符。

```yaml
media_player.office:
  queue:
    - queue_id: 1
      song: Alone Again
      album: After Hours
      artist: The Weeknd
      image_url: >-
        http://resources.example.com/images/640x640.jpg
      media_id: "134788274"
      album_id: "134788273"
    - queue_id: 2
      song: Too Late
      album: After Hours
      artist: The Weeknd
      image_url: >-
        http://resources.example.com/images/640x640.jpg
      media_id: "134788275"
      album_id: "134788273"
```

## 温馨提示

- 先使用此动作找到 `queue_id` 值，然后将它们传递给 [移动队列项目](/home-assistant/actions/heos.move_queue_item/) 或 [从队列中移除](/home-assistant/actions/heos.remove_from_queue/)。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [移动队列项目](/home-assistant/actions/heos.move_queue_item/)：重新排列 HEOS 媒体播放器播放队列中的一个或多个项目。




- [从队列中移除](/home-assistant/actions/heos.remove_from_queue/)：从 HEOS 媒体播放器的播放队列中移除一个或多个项目。

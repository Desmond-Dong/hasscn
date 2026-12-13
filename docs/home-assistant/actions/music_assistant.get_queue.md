---
title: 获取队列详情
action: music_assistant.get_queue
domain: music_assistant
response: required
description: 检索 Music Assistant 播放器当前活动队列的详细信息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - music_assistant.transfer_queue
  - music_assistant.get_library
search: false
---

# 获取队列详情

使用此动作可检索 Music Assistant 播放器当前活动队列的详细信息。它会返回队列中当前和下一个条目的信息，你可以用它来构建自定义媒体仪表盘。根据需要，它还可以返回队列中的条目。

此动作不会对播放器进行任何更改。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中获取队列详情：

1. 进入 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你想要检索其队列的 Music Assistant 媒体播放器。
6. 从该目标显示的动作中，选择 **获取队列详情**。
7. 填写你要使用的选项。
8. 在 **响应变量** 字段中，输入一个用于存储数据的名称，例如 `queue_info`。
9. 选择 **保存**。

### UI 中的选项

- **`Limit`**：返回的队列条目的最大数量。保持为 0 则只返回队列详情。
- **`Offset`**：开始返回条目的队列位置。需要设置 **Limit**。
- **`Username`**：以此 Music Assistant 用户身份检索队列条目。当该用户无权访问播放器时，此动作将失败。如果省略，则以启动该动作的 Home Assistant 用户身份检索条目（前提是该用户已关联到某个 Music Assistant 用户）；否则，以 Home Assistant 所连接的账户身份检索。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `music_assistant.get_queue`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: music_assistant.get_queue
  target:
    entity_id: media_player.kitchen_speaker
  response_variable: queue_info
```

</details>

### YAML 中的选项

- **`limit`**（`integer`，可选，默认 `0`）：返回的队列条目的最大数量。保持为 `0` 则只返回队列详情。
- **`offset`**（`integer`，可选，默认 `0`）：开始返回条目的队列位置。需要设置 **Limit**。
- **`username`**（`string`，可选）：以此 Music Assistant 用户身份检索队列条目。当该用户无权访问播放器时，此动作将失败。如果省略，则以启动该动作的 Home Assistant 用户身份检索条目（前提是该用户已关联到某个 Music Assistant 用户）；否则，以 Home Assistant 所连接的账户身份检索。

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

此动作返回目标播放器的队列详情，以实体 ID 为键。每个条目包含队列中当前和下一个条目及其元数据。

此示例将当前播放曲目的名称存储在一个[输入文本](/home-assistant/integrations/input_text/)辅助元素中，然后你可以在仪表盘上显示它：

<details>
<summary>示例 YAML 配置</summary>

```yaml
script: |
  sequence:
    - action: music_assistant.get_queue
      target:
        entity_id: media_player.kitchen_speaker
      response_variable: queue_info
    - action: input_text.set_value
      target:
        entity_id: input_text.now_playing
      data:
        value: "{{ queue_info['media_player.kitchen_speaker'].current_item.name }}"
```

</details>

当你设置了 **Limit** 时，每个条目还会包含一个 `queue_items` 列表，其中包含所请求的条目，格式与当前和下一个条目相同。每个条目都有一个 `queue_item_id`，用于在队列中标识它。

此示例发送一条通知，包含队列中前五个条目的名称：

<details>
<summary>示例 YAML 配置</summary>

```yaml
script: |
  sequence:
    - action: music_assistant.get_queue
      target:
        entity_id: media_player.kitchen_speaker
      data:
        limit: 5
      response_variable: queue_info
    - action: notify.notify
      data:
        message: >
          队列中：
          {{ queue_info['media_player.kitchen_speaker'].queue_items
             | map(attribute='name') | join(', ') }}
```

</details>

## 须知

- 某些元数据（例如收藏状态、露骨内容状态、上次播放时间、播放次数和唱片封面 URL）仅适用于 Music Assistant 资料库中的条目。
- 不设置 **Limit** 时，此动作只读取 Home Assistant 已有的队列详情。设置了限制后，它还会向 Music Assistant 服务器请求这些条目。
- 以特定用户身份检索队列条目需要 Music Assistant 服务器版本 2.11 或更高版本。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [转移播放队列](/home-assistant/actions/music_assistant.transfer_queue/)：将一个播放器的队列转移到另一个 Music Assistant 播放器。




- [获取媒体库项目](/home-assistant/actions/music_assistant.get_library/)：从 Music Assistant 媒体库中检索项目。

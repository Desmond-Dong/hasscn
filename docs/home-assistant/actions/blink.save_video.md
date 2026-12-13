---
title: 保存视频
action: blink.save_video
domain: blink
description: 将 Blink 摄像头最近录制的视频片段保存到本地文件。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - blink.save_recent_clips
  - blink.record
  - blink.trigger_camera
search: false
---

# 保存视频

**Blink: Save video** 动作会将 Blink 摄像头最近录制的视频片段保存到本地文件。

当您想在自己的系统上保留片段副本，而不是依赖 Blink 的服务器时，这个功能非常实用，例如在检测到移动时保存最新录像。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要通过自动化或脚本保存视频：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要保存其最近片段的 Blink 摄像头。
6. 在该目标显示的动作中，在 **Blink** 下，选择 **保存视频**。
7. 输入片段保存位置的 **文件名**。
8. 选择 **保存**。

### UI 中的选项

- **`File name`**（必需）：片段保存文件的完整路径。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `blink.save_video`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: blink.save_video
  target:
    entity_id: camera.blink_front_door
  data:
    filename: "/config/www/blink_front_door.mp4"
```

</details>

这会将 `camera.blink_front_door` 最近录制的片段保存到 `/config/www/blink_front_door.mp4`。

### YAML 中的选项

- **`filename`**（`string`，必需）：片段保存文件的完整路径。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 camera 实体 运行动作。

- **实体**：一个特定的 camera 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 camera 实体。
- **区域**：某个房间或区域中的所有 camera 实体。
- **楼层**：某个楼层上的所有 camera 实体。
- **标签**：共享某个标签的所有 camera 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 camera 实体。

## 注意事项

- `filename` 中的路径必须位于 Home Assistant 允许写入的目录内。默认情况下，配置目录中的 `www` 文件夹以及每个已配置的[媒体目录](/home-assistant/integrations/homeassistant/#media_dirs)都是允许的，因此像 `/config/www/blink.mp4` 或 `/media/blink.mp4` 这样的路径无需额外设置即可使用。若要保存到其他位置（例如 `/tmp`），请在 `configuration.yaml` 文件的 [`homeassistant:`](/home-assistant/integrations/homeassistant/) 部分将该目录添加到 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs) 中。
- 连续的 Blink 动作之间请至少间隔 5 秒。调用过快可能会被限流并忽略。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：检测到移动时保存最新片段

当检测到移动时，将最近录制的片段保存到本地，并在文件名中包含日期和时间，这样每次录像都会保存为单独的文件。

- **触发器**：状态改变
  - **实体**：Blink 前门移动检测传感器
  - **到**：Detected
- **动作**：Blink: Save video
  - **目标**：前门摄像头
  - **文件名**：包含当前日期和时间的路径

<details>
<summary>检测到移动时保存 Blink 视频的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
    alias: "Save Blink video on motion"
    triggers:
      - trigger: state
        entity_id: binary_sensor.blink_front_door_motion_detected
        to: "on"
    actions:
      - action: blink.save_video
        target:
          entity_id: camera.blink_front_door
        data:
          filename: "/config/www/blink_{{ now().strftime('%Y%m%d_%H%M%S') }}.mp4"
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



- [保存最近的片段](/home-assistant/actions/blink.save_recent_clips/)：将 Blink 摄像头的所有最近视频片段保存到本地目录。




- [录制](/home-assistant/actions/blink.record/)：请求 Blink 摄像头录制一段新的视频片段。




- [触发摄像头](/home-assistant/actions/blink.trigger_camera/)：请求 Blink 摄像头拍摄一张新图像。

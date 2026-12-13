---
title: 从过去拍摄摄像头快照
action: reolink.snapshot_past
domain: reolink
description: 从摄像头录像中截取过去某一时刻的快照并保存到文件中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - reolink.ptz_move
  - reolink.play_chime
  - camera.snapshot
search: false
---

# 从过去拍摄摄像头快照

使用此动作从 Reolink 摄像头的录像中截取一张静态图像并保存到文件，例如在检测到移动前几秒发生了什么。普通快照始终显示当前时刻。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中从过去拍摄快照：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要截取的 Reolink 摄像头实体，例如 **Fluent**。
6. 在该目标显示的动作中，选择 **从过去拍摄摄像头快照**。
7. 设置您想要快照的 **时间戳** 以及保存快照的 **文件名**。
8. 选择 **保存**。

### UI 中的选项

- **`Timestamp`**（必需）：要截取快照的时间点，使用 Home Assistant 的本地时间。
- **`Filename`**（必需）：保存快照文件的完整路径。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `reolink.snapshot_past`。基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: reolink.snapshot_past
  target:
    entity_id: camera.front_door_fluent
  data:
    timestamp: "2025-09-29 14:30:00"
    filename: "/config/www/front_door.jpg"
```

</details>

这会将 `camera.front_door_fluent` 在 2025 年 9 月 29 日 14:30:00 录制的图像保存到 `/config/www/front_door.jpg`。

### YAML 中的选项

- **`timestamp`**（`string`，必需）：要截取快照的时间点，使用 Home Assistant 的本地时间，例如 2025-09-29 14:30:00。
- **`filename`**（`string`，必需）：保存快照文件的完整路径。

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

## 了解更多

- 摄像头需要录制到 SD 卡或 NVR/Home Hub，并且您请求的时刻必须存在录像。如果摄像头在该时刻没有录制，动作将失败。
- 快照取自 **时间戳** 之后 10 秒内的第一帧视频，因此图像可能比您请求的时刻稍晚。
- 分辨率取决于您所针对的摄像头实体：**Fluent** 摄像头实体提供低分辨率图像，**Clear** 摄像头实体提供高分辨率图像。
- **文件名** 中的路径必须位于 Home Assistant 有写入权限的目录内。默认情况下，配置目录中的 `www` 文件夹以及每个已配置的[媒体目录](/home-assistant/integrations/homeassistant/#media_dirs)都是允许的，因此像 `/config/www/front_door.jpg` 或 `/media/front_door.jpg` 这样的路径无需额外设置即可使用。要保存到其他位置（例如 `/tmp`），请在 `configuration.yaml` 文件的 [`homeassistant:`](/home-assistant/integrations/homeassistant/) 部分将该目录添加到 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。
- 路径中尚不存在的文件夹会自动为您创建。
- **时间戳** 以 Home Assistant 的本地时间输入，并自动转换为摄像头的时区。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：保存检测到人员之前的瞬间

在检测到人员前五秒拍摄快照，使图像显示正在接近的人员，而不是事件被报告后的情况。

- **触发器**：检测到人员
- **动作**：从过去拍摄摄像头快照
  - **目标**：前门摄像头，Fluent 流
  - **时间戳**：五秒前
  - **文件名**：包含当前日期和时间的路径

<details>
<summary>显示示例 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  - alias: "Save a snapshot of the moment just before a person was detected"
    triggers:
      - trigger: state
        entity_id: binary_sensor.front_door_person
        to: "on"
    actions:
      - action: reolink.snapshot_past
        target:
          entity_id: camera.front_door_fluent
        data:
          timestamp: "{{ (now() - timedelta(seconds=5)).isoformat() }}"
          filename: "/config/www/front_door_{{ now().strftime('%Y%m%d-%H%M%S') }}.jpg"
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



- [PTZ 移动](/home-assistant/actions/reolink.ptz_move/)：以指定速度移动 Reolink 摄像头。




- [播放铃声](/home-assistant/actions/reolink.play_chime/)：在 Reolink Chime 上播放铃声。




- [拍摄摄像头快照](/home-assistant/actions/camera.snapshot/)：从摄像头拍摄快照。

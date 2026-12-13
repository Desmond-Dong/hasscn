---
title: 停止
action: ffmpeg.stop
domain: ffmpeg
description: 停止分析基于 FFmpeg 的传感器的数据流。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - ffmpeg.start
  - ffmpeg.restart
search: false
---

# 停止

使用此动作停止 FFmpeg 传感器。传感器将停止分析其摄像头或音频流，同时还能节省 FFmpeg 占用的处理能力。

此动作适用于 [FFmpeg motion](/home-assistant/integrations/ffmpeg_motion/) 和 [FFmpeg noise](/home-assistant/integrations/ffmpeg_noise/) 集成的二进制传感器，它们使用 [FFmpeg](/home-assistant/integrations/ffmpeg/) 来分析摄像头或音频流。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中停止 FFmpeg 传感器：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **FFmpeg: Stop**。
6. 可选：在 **实体** 中选择 FFmpeg 传感器。留空则停止所有 FFmpeg 传感器。
7. 选择 **保存**。

此动作不支持目标。您需要改用 **实体** 选项来选择传感器。

### UI 中的选项

- **`Entity`**（可选）：要停止的 FFmpeg 传感器。如果留空，该动作将应用于所有 FFmpeg 传感器。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `ffmpeg.stop`。基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: ffmpeg.stop
  data:
    entity_id: binary_sensor.driveway_motion
```

</details>

这将停止 `binary_sensor.driveway_motion` 传感器。

### YAML 中的选项

- **`entity_id`**（`[string, list]`，可选）：要停止的一个或多个 FFmpeg 传感器。如果省略，该动作将应用于所有 FFmpeg 传感器。

## 了解更多

- 传感器停止期间处于不可用状态。
- 已停止的传感器会保持停止状态，直到您再次启动它，或者直到 Home Assistant 重启且该传感器启用了 `initial_state`。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：到家时停止移动侦测分析

当您在家时，不需要车道摄像头的移动警报。停止传感器还能节省 FFmpeg 占用的处理能力。

- **触发器**：进入地理位置区域（zone）
  - **目标**：您
  - **地理位置区域**：家
- **动作**：FFmpeg: Stop
  - **实体**：车道移动（`binary_sensor.driveway_motion`）

<details>
<summary>到家时停止移动侦测分析的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Stop driveway motion analysis when I get home"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.you
      options:
        zone: zone.home
  actions:
    - action: ffmpeg.stop
      data:
        entity_id: binary_sensor.driveway_motion
```

</details>

</details>

### 自动化：早上停止婴儿房的监听

在 07:00，当大家都起床后，停止婴儿房摄像头的 FFmpeg 噪声传感器。

- **触发器**：时间
  - **时间**：07:00
- **动作**：FFmpeg: Stop
  - **实体**：婴儿房噪声（`binary_sensor.nursery_noise`）

<details>
<summary>早上停止噪声传感器的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Stop the nursery noise sensor in the morning"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: ffmpeg.stop
      data:
        entity_id: binary_sensor.nursery_noise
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



- [启动](/home-assistant/actions/ffmpeg.start/)：开始分析基于 FFmpeg 的传感器的流。




- [重新启动](/home-assistant/actions/ffmpeg.restart/)：停止并重新启动基于 FFmpeg 的传感器。

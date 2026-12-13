---
title: ADB 命令
action: androidtv.adb_command
domain: androidtv
response: optional
description: 向 Android 或 Fire TV 设备发送按键命令或 ADB shell 命令。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - androidtv.learn_sendevent
  - androidtv.download
  - androidtv.upload
search: false
---

# ADB 命令

使用此动作向你的 Android 或 Fire TV 设备发送按键命令（例如 `HOME` 或 `UP`）或原始 ADB shell 命令。如果该命令返回任何输出，输出会作为动作响应返回，存储在媒体播放器实体的 `adb_response` 属性中，并以 info 级别记录到日志。

此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中发送命令：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你要设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在别的对象调用它们时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择你要控制的对象。在 **By target** 下（参见[目标](#targets)），选择要控制的 Android 或 Fire TV 设备。
6. 从该目标显示的动作中，选择 **ADB command**。
7. 输入你要发送的 **Command**。
8. 选择 **Save**。

### 界面中的选项

- **`Command`**：按键命令（例如 `HOME`）或 ADB shell 命令。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `androidtv.adb_command`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: androidtv.adb_command
  target:
    entity_id: media_player.fire_tv_living_room
  data:
    command: HOME
```

</details>

这会向 `media_player.fire_tv_living_room` 发送 `HOME` 按键命令。

### YAML 中的选项

- **`command`**（`string`，必需）：按键命令（例如 `HOME`）或 ADB shell 命令。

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

此动作可以返回数据。响应变量是可选的。如果设置了它，可以在同一自动化或脚本的后续步骤中使用这些数据。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

## 注意事项

- 按键命令包括 `POWER`、`SLEEP`、`HOME`、`UP`、`DOWN`、`LEFT`、`RIGHT`、`CENTER`、`BACK` 和 `MENU`。完整列表位于后端 [androidtv](https://github.com/JeffLIrion/python-androidtv) 包中。
- 使用特殊命令 `GET_PROPERTIES` 可检索 Home Assistant 用于确定设备状态的各种属性。结果会作为动作响应返回，存储在 `adb_response` 属性中，当你想要编写自己的自定义状态检测规则时会很有帮助。
- 当命令返回输出时，可以从 `adb_response` 属性中读取，例如使用 `{{ state_attr('media_player.fire_tv_living_room', 'adb_response') }}`。
- 通过 ADB 发送 `UP` 和 `HOME` 之类的按键命令可能较慢。要更快地发送它们，请使用[了解 sendevent](/home-assistant/actions/androidtv.learn_sendevent/) 将按钮按下转换为更快的 `sendevent` 命令。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在就寝时间关闭电视

发送 `SLEEP` 命令，让设备按计划进入睡眠状态。

- **触发器**：时间
  - **在时间**：`23:00`
- **动作**：Android Debug Bridge: ADB command
  - **目标**：Living room Fire TV
  - **Command**：`SLEEP`

<details>
<summary>显示示例 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  - alias: "Put the Fire TV to sleep at bedtime"
    triggers:
      - trigger: time
        at: "23:00:00"
    actions:
      - action: androidtv.adb_command
        target:
          entity_id: media_player.fire_tv_living_room
        data:
          command: SLEEP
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



- [学习 sendevent](/home-assistant/actions/androidtv.learn_sendevent/)：将遥控器按键操作转换为更快的 ADB sendevent 命令。




- [下载](/home-assistant/actions/androidtv.download/)：将文件从 Android 或 Fire TV 设备下载到您的 Home Assistant 实例。




- [上传](/home-assistant/actions/androidtv.upload/)：将文件从您的 Home Assistant 实例上传到 Android 或 Fire TV 设备。

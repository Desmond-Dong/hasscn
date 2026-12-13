---
title: 发送通知消息
action: nfandroidtv.send_message
domain: nfandroidtv
description: 向您的 Android TV 或 Fire TV 发送通知，支持图片、图标以及对话框外观自定义。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
since: 2026.7
related_actions:
  - notify.send_message
search: false
---

# 发送通知消息

**发送通知消息**动作会向安装了 **Notifications for Android TV / Fire TV** 应用的 Android TV 或 Fire TV 发送通知。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中发送通知：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Notifications for Android TV / Fire TV: Send a notification message**。
6. 在 **目标** 下，选择要发送消息的通知设备（参见[目标](#targets)）。
7. 为通知添加一条消息。
8. _可选_：添加标题、图片、图标或其他设置。
9. 选择 **保存**。

### UI 中的选项

- **`Title`**（可选）：通知的标题。
- **`Message`**（必需）：通知文本。
- **`Image`**（可选）：显示在通知文本上方的图片。
- **`Icon`**（可选）：显示为通知图标的图片，位于通知文本左侧。
- **`Position`**（可选）：通知对话框在屏幕上出现的位置。可选右下、左下、右上、左上或居中。
- **`Duration`**（可选）：通知保持可见的时间。
- **`Interactive`**（可选）：交互模式，允许通过遥控器手动关闭通知或展开查看更多详情。
- **`Background color`**（可选）：通知对话框背景的颜色。可选 <!-- textlint-disable -->grey<!-- textlint-enable -->、black、indigo、green、red、cyan、teal、amber 或 pink。
- **`Font size`**（可选）：标题和消息文本的大小。可选 small、medium、large 或 maximum。
- **`Transparency`**（可选）：背景的透明度。可选 0%（不透明）、25%、50%、75% 或 100%（不可见）。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `nfandroidtv.send_message`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: nfandroidtv.send_message
  target:
    entity_id: notify.my_tv
  data:
    message: "There is a frog in the garden!"
```

</details>

### YAML 中的选项

- **`title`**（`string`，可选）：通知的标题。
- **`message`**（`string`，必需）：通知文本。
- **`image`**（`map`，可选）：显示在通知文本上方的图片。
- **`icon`**（`map`，可选）：显示为通知图标的图片，位于通知文本左侧。
- **`position`**（`string`，可选）：通知对话框在屏幕上出现的位置。可选 `bottom-right`、`bottom-left`、`top-right`、`top-left` 或 `center`。
- **`duration`**（`map`，可选）：通知保持可见的时间。
- **`interactive`**（`boolean`，可选，默认 `false`）：交互模式，允许通过遥控器手动关闭通知或展开查看更多详情。
- **`background_color`**（`string`，可选）：通知对话框背景的颜色。可选 `grey`、`black`、`indigo`、`green`、`red`、`cyan`、`teal`、`amber` 或 `pink`。
- **`fontsize`**（`string`，可选）：标题和消息文本的大小。可选 `small`、`medium`、`large` 或 `max`。
- **`transparency`**（`string`，可选）：背景的透明度。可选 `0%`（不透明）、`25%`、`50%`、`75%` 或 `100%`（不可见）。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 notify 实体 运行动作。

- **实体**：一个特定的 notify 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 notify 实体。
- **区域**：某个房间或区域中的所有 notify 实体。
- **楼层**：某个楼层上的所有 notify 实体。
- **标签**：共享某个标签的所有 notify 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 notify 实体。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 动作：发送带有前门摄像头快照的通知

发送一条包含前门摄像头快照的通知。

- **动作**：Notifications for Android TV / Fire TV: Send a notification message
  - **目标**：客厅电视（`notify.living_room_tv`）
  - **消息**：有人在前门
  - **图片**：来自 `camera.front_door` 的快照

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: nfandroidtv.send_message
  target:
    entity_id: notify.living_room_tv
  data:
    message: "Someone is at the door"
    image:
      media_content_id: media-source://camera/camera.front_door
      media_content_type: application/vnd.apple.mpegurl
```

</details>

### 自动化：启动 Final Fantasy XIV 时向电视发送一次性密码

当您在 PlayStation 主机上启动 Final Fantasy XIV 时，自动将来自 [OTP 传感器](/home-assistant/integrations/otp/) 的一次性密码发送到您的电视，无需拿起其他设备即可轻松登录。

- **触发器**：状态改变，媒体标题变为 `FINAL FANTASY XIV Online`
- **动作**：Notifications for Android TV / Fire TV: Send a notification message
  - **目标**：客厅电视（`notify.living_room_tv`）
  - **标题**：您的一次性密码
  - **消息**：使用 `sensor.otp_final_fantasy_xiv` 当前状态的模板
  - **图标**：来自本地媒体源的 `ffxiv_meteor.png`
  - **字体大小**：Medium
  - **位置**：右下
  - **持续时间**：30 秒
  - **透明度**：75%
  - **背景颜色**：Amber

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  triggers:
    trigger: state
    entity_id: media_player.playstation_5
    attribute: media_title
    to: FINAL FANTASY XIV Online
  actions:
    action: nfandroidtv.send_message
    target:
      entity_id: notify.living_room_tv
    data:
      title: "Your One-Time Password"
      message: |
        {{ states('sensor.otp_final_fantasy_xiv') }}
      icon:
        media_content_id: media-source://media_source/local/ffxiv_meteor.png
        media_content_type: image/png
      fontsize: medium
      position: bottom-right
      duration:
        seconds: 30
      transparency: 75%
      background_color: amber
```

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [发送通知消息](/home-assistant/actions/notify.send_message/)：向一个或多个 notify 实体发送通知消息。

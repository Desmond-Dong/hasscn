---
title: 发送消息
action: smtp.send_message
domain: smtp
description: 发送电子邮件通知。可选择使用 HTML 格式，并包含内嵌图片或附加图片及其他文件。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
since: 2026.8
related_actions:
  - notify.send_message
search: false
---

# 发送消息

**SMTP: 发送消息** 动作会发送一封电子邮件通知。你可以使用纯文本或 HTML 内容，在 HTML 正文中内嵌图片，并附加图片或其他文件。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中发送通知：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **SMTP: 发送消息**。
6. 在 **目标** 下，选择要向其发送消息的通知设备（参见[目标](#targets)）。
7. 在 **消息** 中，输入通知的消息内容。
8. _可选_：在 **标题** 中输入消息主题，在 **HTML 消息** 中添加 HTML 内容，或在 **附件** 中附加文件。
9. 选择 **保存**。

### UI 中的选项

- **`Title`**（可选）：电子邮件通知的主题。
- **`Message`**（必需）：电子邮件通知的纯文本消息正文。
- **`HTML message`**（可选）：电子邮件通知的 HTML 正文。使用 HTML 可以创建带有格式、图片、链接、表格和自定义样式的富文本邮件内容。
- **`Attachments`**（可选）：从摄像头、图片、TTS 或本地媒体源附加图片或其他文件。选择摄像头实体时，将捕获当前视图的快照并附加到电子邮件中。
- **`Priority`**（可选）：电子邮件通知的优先级。可能的值为 **lowest**、**low**、**normal**、**high** 和 **highest**。对此设置的支持因电子邮件客户端而异。

#### 附件选项

附件在 **附件** 字段中配置。每一项支持：

- **`Media source`**（必需）：选择要附加到电子邮件中的摄像头、图片、TTS 或本地媒体源。如果选择了摄像头源，则在发送电子邮件时会捕获其当前视图的快照。
- **`Filename`**（可选）：指定附件的文件名。对于摄像头、图片和 TTS 媒体源，此项为必填；对于本地媒体源，此项为可选。
- **`Content-ID`**（可选）：用于将此图片直接嵌入 HTML 邮件正文中的唯一标识符。

<br>

:::tip
要将附件嵌入 HTML 正文，请为其分配一个 **Content-ID**，并使用 `cid:` URL 方案进行引用。例如，要嵌入一张图片：

```html
<img src="cid:bird_feeder_snapshot">
```

`cid:` 后面的值必须与附件的 **Content-ID** 匹配。
:::

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `smtp.send_message`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: smtp.send_message
  target:
    entity_id: notify.recipient
  data:
    title: "Reminder"
    message: "Have you considered frogs?"
```

</details>

### YAML 中的选项

- **`title`**（`string`，可选）：电子邮件通知的主题。
- **`message`**（`string`，必需）：电子邮件通知的纯文本消息正文。
- **`html`**（`string`，可选）：电子邮件通知的 HTML 正文。使用 HTML 可以创建带有格式、图片、链接、表格和自定义样式的富文本邮件内容。
- **`attachments`**（`list`，可选）：从摄像头、图片、TTS 或本地媒体源附加图片或其他文件。选择摄像头实体时，将捕获当前视图的快照并附加到电子邮件中。
- **`priority`**（`string`，可选）：电子邮件通知的优先级。可能的值为 `lowest`、`low`、`normal`、`high` 和 `highest`。对此设置的支持因电子邮件客户端而异。

#### YAML 中的附件选项

附件在 `attachments` 字段中配置。每一项支持：

- **`media_source`**（`map`，必需）：选择要附加到电子邮件中的摄像头、图片、TTS 或本地媒体源。如果选择了摄像头源，则在发送电子邮件时会捕获其当前视图的快照。
- **`filename`**（`string`，可选）：指定附件的文件名。对于摄像头、图片和 TTS 媒体源，此项为必填；对于本地媒体源，此项为可选。
- **`content_id`**（`string`，可选）：用于将此图片直接嵌入 HTML 邮件正文中的唯一标识符。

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

### 自动化：发送带有内嵌摄像头快照的喂鸟器活动通知

当喂鸟器检测到移动时，发送一封电子邮件通知，其中最新的摄像头快照内嵌在 HTML 消息中。

- **触发器**：检测到移动（`motion.detected`）
- **动作**：SMTP: 发送消息（`smtp.send_message`）
  - **目标**：接收者（`notify.recipient`）

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Email bird feeder motion snapshot"
  triggers:
    - trigger: motion.detected
      target:
        entity_id: binary_sensor.bird_feeder
  actions:
    - action: smtp.send_message
      target:
        entity_id: notify.recipient
      data:
        title: "🐦️ Bird feeder activity detected"
        message: "Motion was detected at the bird feeder."
        html: |
            <html>
              <body>
                <h2>🐦️ Bird feeder activity detected</h2>
                <p>Motion was detected at the bird feeder. See the captured snapshot below.</p>
                <img src="cid:bird_feeder_snapshot" alt="Bird feeder snapshot">
              </body>
            </html>
        attachments:
            - media_source:
                media_content_id: media-source://camera/camera.bird_feeder
                media_content_type: image/jpeg
              filename: bird_feeder_snapshot.jpg
              content_id: bird_feeder_snapshot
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

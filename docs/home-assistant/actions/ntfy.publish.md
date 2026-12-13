---
title: 发布通知
action: ntfy.publish
domain: ntfy
description: 向 ntfy 主题发布一条通知。可选地通过优先级、链接、附件、标签、表情符号等自定义消息内容和外观。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
since: 2025.10
related_actions:
  - notify.send_message
  - ntfy.clear
  - ntfy.delete
search: false
---

# 发布通知

**ntfy: 发布通知**动作会向 **ntfy** 主题发布一条通知消息。

通过 **ntfy: 发布通知**动作，您可以充分利用 **ntfy** 服务的各项功能。您可以通过优先级、链接、附件、标签、表情符号等自定义消息内容和外观。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中发送通知：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **ntfy: 发布通知**。
6. 在 **目标** 下，选择您想要通知的主题（参见[目标](#targets)）。
7. _可选_：自定义消息优先级、添加表情符号，或添加 URL、附件和操作按钮等交互元素。
8. 选择 **保存**。

### UI 中的选项

- **`Title`**（可选）：通知消息的标题。
- **`Message`**（可选）：您的通知消息。如果未提供值，则默认为字符串 `triggered`。
- **`Format as Markdown`**（可选）：为消息正文启用 Markdown 格式。语法详情请参阅 [Markdown 指南](https://www.markdownguide.org/basic-syntax/)。
- **`Tags/Emojis`**（可选）：为通知添加标签或表情符号。表情符号（使用 `smile` 等短代码）将显示在通知标题或消息中。其他标签将显示在通知内容下方。
- **`Message priority`**（可选）：所有消息都有一个优先级，它根据配置的振动模式、通知声音以及在通知栏或弹出窗口中的可见性，决定您的手机通知您的紧急程度。
- **`Click URL`**（可选）：点击通知时打开的 URL。
- **`Delay delivery`**（可选）：设置消息发送的延迟。最小延迟为 10 秒，最大为 3 天。
- **`Attachment URL`**（可选）：通过 URL 附加图片或其他文件。
- **`Attach local file`**（可选）：通过从本地文件、摄像头、文本转语音或图片媒体来源上传来附加图片或其他文件。选择摄像头实体（entity）时，将捕获当前视图的快照并附加到通知中。
- **`Attachment filename`**（可选）：为附件指定自定义文件名，包括文件扩展名（例如 `snapshot.jpg`）。如果未提供，文件名默认为 _attachment_（例如 `attachment.jpg`）。
- **`Forward to email`**（可选）：指定转发通知的地址，例如 `mail@example.com`。
- **`Phone call`**（可选）：用于拨打电话并使用文本转语音朗读消息的电话号码。需要 ntfy Pro 并事先验证电话号码。
- **`Icon URL`**（可选）：包含一个将显示在通知文本旁边的图标。仅支持 JPEG 和 PNG 图片。
- **`Action buttons`**（可选）：最多可以在通知下方添加三个操作按钮（**[打开网站/应用](#open-a-website-or-app)**、**[发送 Android 广播](#send-android-broadcast)**、**[发送 HTTP 请求](#send-http-request)** 或 **[复制到剪贴板](#copy-to-clipboard)**）。当点击或轻点相应按钮时，操作将被执行。
- **`Sequence ID`**（可选）：输入消息或序列 ID 以更新现有通知，或指定一个序列 ID 以便稍后在更新、清除（标记为已读并关闭）或删除通知时引用。

:::note
所有参数都是可选的。如果 **message** 留空，通知将使用默认文本：`triggered`。如果未指定 **priority**，将使用默认优先级（3）。
:::

:::tip
查看[表情符号参考](https://docs.ntfy.sh/emojis/)以获取受支持的表情符号短代码完整列表。
:::

#### 操作按钮选项

##### 打开网站或应用

- **`Action type`**（必需）：选择 **打开网站/应用**，以便在点击或轻点按钮时打开网站或应用。
- **`Label`**（必需）：通知中操作按钮的标签。
- **`URL`**（必需）：轻点操作时打开的 URL。
- **`Clear`**（可选）：轻点操作按钮后清除通知。

##### 发送 HTTP 请求

- **`Action type`**（必需）：选择 **发送 HTTP 请求**，以便在点击或轻点按钮时发送 HTTP 请求。
- **`Label`**（必需）：通知中操作按钮的标签。
- **`URL`**（必需）：HTTP 请求将发送到的 URL。
- **`HTTP method`**（可选）：请求使用的 HTTP 方法，默认为 `POST`。
- **`HTTP headers`**（可选）：请求中传递的 HTTP 标头（键值对）。
- **`HTTP body`**（可选）：在 HTTP 正文中发送的有效载荷。
- **`Clear`**（可选）：轻点操作按钮后清除通知。

##### 发送 Android 广播

- **`Action type`**（必需）：选择 **发送 Android 广播**，以便在点击或轻点按钮时发送 Android 广播 intent。
- **`Label`**（必需）：通知中操作按钮的标签。
- **`Intent`**（可选）：Android intent 名称。默认为 `io.heckel.ntfy.USER_ACTION`。
- **`Intent extras`**（可选）：Android intent 附加数据（键值对）。
- **`Clear`**（可选）：轻点操作按钮后清除通知。

##### 复制到剪贴板

- **`Action type`**（必需）：选择 **复制到剪贴板**，以便在点击或轻点按钮时将给定值复制到剪贴板。
- **`Label`**（必需）：通知中操作按钮的标签。
- **`Value`**（必需）：要复制到剪贴板的值。
- **`Clear`**（可选）：轻点操作按钮后清除通知。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `ntfy.publish`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: ntfy.publish
  target:
    entity_id: notify.mytopic
```

</details>

这会向主题 `mytopic` 发送一条内容为 `triggered` 的通知。

### YAML 中的选项

- **`title`**（`string`，可选）：通知消息的标题。
- **`message`**（`string`，可选）：您的通知消息。如果未提供值，则默认为字符串 `triggered`。
- **`markdown`**（`boolean`，可选，默认 `false`）：设置为 true 以启用消息正文的 Markdown 格式。
- **`tags`**（`list`，可选）：为通知添加标签或表情符号。表示标签或表情符号代码的字符串列表。
- **`priority`**（`integer`，可选）：通知的优先级（1 = 最低，2 = 低，3 = 默认，4 = 高，5 = 最高）。
- **`click`**（`string`，可选）：点击通知时打开的 URL。
- **`delay`**（`map`，可选）：设置消息发送的延迟。最小延迟为 10 秒，最大延迟为 3 天。
- **`attach`**（`string`，可选）：通过 URL 附加图片或其他文件。
- **`attach_file`**（`map`，可选）：通过从本地文件、摄像头、文本转语音或图片媒体来源上传来附加图片或其他文件。选择摄像头实体（entity）时，将捕获当前视图的快照并附加到通知中。
- **`filename`**（`string`，可选）：附件的自定义文件名，包括文件扩展名。
- **`email`**（`string`，可选）：转发通知的电子邮件地址。
- **`call`**（`string`，可选）：用于拨打电话并使用文本转语音朗读消息的电话号码。
- **`icon`**（`string`，可选）：将显示在通知文本旁边的图标的 URL。
- **`actions`**（`list`，可选）：最多可以在通知下方添加三个操作按钮（**[`view`](#action-view)**、**[`broadcast`](#action-broadcast)**、**[`http`](#action-http)** 或 **[`copy`](#action-copy)**）。当点击或轻点相应按钮时，操作将被执行。
- **`sequence_id`**（`string`，可选）：用于更新现有通知的消息或序列 ID，或稍后在更新、清除或删除通知时引用的序列 ID。

#### YAML 中的操作按钮选项

##### 动作 `view`

- **`type`**（`string`，必需）：输入 `view` 以在点击或轻点按钮时打开网站或应用。
- **`label`**（`string`，必需）：通知中操作按钮的标签。
- **`url`**（`string`，必需）：通知中操作按钮的标签。
- **`clear`**（`boolean`，可选，默认 `false`）：轻点操作按钮后清除通知。

##### 动作 `http`

- **`type`**（`string`，必需）：输入 `http` 以在点击或轻点按钮时发送 HTTP 请求。
- **`label`**（`string`，必需）：通知中操作按钮的标签。
- **`url`**（`string`，必需）：HTTP 请求将发送到的 URL。
- **`method`**（`string`，可选）：请求使用的 HTTP 方法，默认为 `POST`。
- **`headers`**（`map`，可选）：随 HTTP 请求一起发送的附加 HTTP 标头（键值对）。
- **`body`**（`string`，可选）：HTTP 的正文。
- **`clear`**（`boolean`，可选，默认 `false`）：轻点操作按钮后清除通知。

##### 动作 `broadcast`

- **`type`**（`string`，必需）：输入 `broadcast` 以在点击或轻点按钮时发送 Android 广播 intent。
- **`label`**（`string`，必需）：通知中操作按钮的标签。
- **`intent`**（`string`，可选）：触发 `broadcast` 动作时发送的 Android intent。默认为 `io.heckel.ntfy.USER_ACTION`。
- **`extras`**（`map`，可选）：以键值对形式包含在 intent 中的附加数据。
- **`clear`**（`boolean`，可选，默认 `false`）：轻点操作按钮后清除通知。

##### 动作 `copy`

- **`type`**（`string`，必需）：输入 `copy` 以在点击或轻点按钮时将给定值复制到剪贴板。
- **`label`**（`string`，必需）：通知中操作按钮的标签。
- **`value`**（`string`，必需）：要复制到剪贴板的值。
- **`clear`**（`boolean`，可选，默认 `false`）：轻点操作按钮后清除通知。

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

### 动作：发送带有摄像头快照的通知

您可以发送带有摄像头快照的通知，例如当有人按门铃时。

- **动作**：ntfy: 发布通知
  - **目标**：ntfy 主题
  - **标题**：`Someone is at the door`
  - **附加本地文件**：在媒体选择器中选择 Demo 摄像头（`camera.demo_camera`）
  - **附件文件名**：`camera-snapshot.jpg`
  - **标签/表情符号**：`bellhop_bell`

<details>
<summary>带有摄像头快照的通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: ntfy.publish
  target:
    entity_id: notify.mytopic
  data:
    title: Someone is at the door
    attach_file:
      media_content_id: media-source://camera/camera.demo_camera
      media_content_type: application/vnd.apple.mpegurl
    filename: camera-snapshot.jpg
    tags:
      - bellhop_bell
```

</details>

</details>

### 动作：发送“死人开关”通知

此动作发送一条仅在指定延迟后才会送达的通知，充当所谓的“死人开关”（dead man's switch）。

要重置计时器（例如，在每日成功签到后），您必须再次发送该通知。这会取消之前安排的通知，并开始新的 24 小时倒计时。

- **动作**：ntfy: 发布通知
  - **目标**：ntfy 主题
  - **标题**：`Dead Man's Switch Activated`
  - **消息**：`I haven't checked in for 24 hours. Please check on me.`
  - **消息优先级**：最高
  - **延迟发送**：`24:00:00`
  - **序列 ID**：`dead-mans-switch-check-in`
  - **标签/表情符号**：`warning`、`skull`

<details>
<summary>死人开关的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: ntfy.publish
  target:
    entity_id: notify.mytopic
  data:
    title: "Dead Man's Switch Activated"
    message: "I haven't checked in for 24 hours. Please check on me."
    priority: 5
    delay:
      hours: 24
    sequence_id: "dead-mans-switch-check-in"
    tags:
      - warning
      - skull
```

</details>

</details>

### 动作：发送打开 URL 的通知

此动作发送一条带有操作按钮的通知，轻点该按钮时会打开特定 URL。例如，您可以发送一条警报，其中包含指向相关仪表盘或摄像头画面的直接链接。

- **动作**：ntfy: 发布通知
  - **目标**：ntfy 主题
  - **消息**：`The garage door has been open for 10 minutes.`
  - **操作按钮**：
    - **动作类型**：打开网站/应用
    - **标签**：`View Garage Camera`
    - 启用 **清除通知**
    - **URL**：`http://homeassistant.local/lovelace/garage`

<details>
<summary>带有打开 URL 按钮的通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: ntfy.publish
  target:
    entity_id: notify.mytopic
  data:
    message: "The garage door has been open for 10 minutes."
    actions:
      - type: view
        label: "View Garage Camera"
        url: "http://homeassistant.local/lovelace/garage"
        clear: true
```

</details>

</details>

### 动作：发送触发 webhook 的通知

此动作发送一条可以通过 HTTP 请求触发 webhook 或其他自动化的通知。例如，您可以创建一个“派对模式”按钮，轻点该按钮时，告诉 Home Assistant 运行一个脚本。

- **动作**：ntfy: 发布通知
  - **目标**：ntfy 主题
  - **消息**：`The party is starting!`
  - **操作按钮**：
    - **动作类型**：发送 HTTP 请求
    - **标签**：`Start Party Mode`
    - **URL**：`http://homeassistant.local/api/webhook/party-mode-webhook`
    - **HTTP 方法**：POST

<details>
<summary>带有触发 webhook 按钮的通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: ntfy.publish
  target:
    entity_id: notify.mytopic
  data:
    message: "The party is starting!"
    actions:
      - type: http
        label: "Start Party Mode"
        url: "http://homeassistant.local/api/webhook/party-mode-webhook"
        method: "POST"
```

</details>

</details>

### 动作：发送复制文本到剪贴板的通知

此动作发送一条允许您将值复制到剪贴板的通知。这对于共享临时信息（如访客 Wi-Fi 密码或访问码）非常有用。

- **动作**：ntfy: 发布通知
  - **目标**：ntfy 主题
  - **标题**：`Guest Wi-Fi Password`
  - **消息**：`Here is the guest Wi-Fi password for today.`
  - **操作按钮**：
    - **动作类型**：复制到剪贴板
    - **标签**：`Copy Password`
    - **值**：`GuestPass1234!`

<details>
<summary>带有复制到剪贴板按钮的通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: ntfy.publish
  target:
    entity_id: notify.mytopic
  data:
    title: "Guest Wi-Fi Password"
    message: "Here is the guest Wi-Fi password for today."
    actions:
      - type: copy
        label: "Copy Password"
        value: "GuestPass1234!"
```

</details>

</details>

### 动作：发送开始睡眠追踪的通知

此动作发送一条可以触发 Android 广播 intent 的通知，以在 Sleep as Android 中开始睡眠追踪。

- **动作**：ntfy: 发布通知
  - **目标**：ntfy 主题
  - **消息**：`Time for bed?`
  - **操作按钮**：
    - **动作类型**：发送 Android 广播
    - **标签**：`Start sleep tracking`
    - **Intent**：`com.urbandroid.sleep.START_SLEEP_TRACK`

<details>
<summary>带有触发 Android 广播按钮的通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: ntfy.publish
  target:
    entity_id: notify.mytopic
  data:
    message: "Time for bed?"
    actions:
      - type: broadcast
        label: "Start sleep tracking"
        intent: "com.urbandroid.sleep.START_SLEEP_TRACK"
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



- [发送通知消息](/home-assistant/actions/notify.send_message/)：向一个或多个 notify 实体发送通知消息。




- [关闭通知](/home-assistant/actions/ntfy.clear/)：通过将消息标记为已读来关闭 ntfy 主题中的消息。




- [删除通知](/home-assistant/actions/ntfy.delete/)：从 ntfy 主题中删除一条通知。

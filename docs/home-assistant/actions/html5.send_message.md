---
title: 发送消息
action: html5.send_message
domain: html5
description: 通过 Web 推送发送通知消息。可选择使用图像、操作按钮和其他设置来自定义通知。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
since: 2026.5
related_actions:
  - notify.send_message
  - html5.dismiss_message
search: false
---

# 发送消息

**HTML5 Push Notifications: Send message** 动作会向已注册 HTML5 推送通知的浏览器或已安装的 Web 应用（PWA）发送通知。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本发送通知：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **HTML5 Push Notifications: Send message**。
6. 在 **目标** 下，选择要向其发送消息的通知设备（参见[目标](#targets)）。
7. 为消息添加标题。
8. _可选_：添加消息、图标、操作按钮或其他设置。
9. 选择 **保存**。

:::note
请记住，下文所述功能的支持情况可能因您使用的浏览器和平台而异。有关各环境兼容性的详细概述，请参阅 [MDN Notifications API 文档](https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API#browser_compatibility)。
:::

### UI 中的选项

- **`标题`**（必需）：通知的标题。
- **`消息`**（可选）：通知的消息正文。
- **`图标`**（可选）：用作通知主图标的图像的 URL 或相对路径。最大尺寸为 320px × 320px。
- **`徽章`**（可选）：在移动平台上替换浏览器图标的小图像的 URL 或相对路径。最大尺寸为 96px × 96px。
- **`图像`**（可选）：用于在通知主体中显示的较大图像的 URL 或相对路径。实验性支持；可能并非在所有平台上都会显示。
- **`标签`**（可选）：通知的标识符。发送具有相同标签的新通知会替换现有通知。如果未指定，则会为每个通知生成唯一的标签。
- **`操作`**（可选）：向通知添加操作按钮。当用户点击按钮时，会向 Home Assistant 发回一个事件。支持的操数量可能因平台而异。（[参见操作按钮选项](#action-button-options)）。
- **`文字方向`**（可选）：通知文字的方向。默认采用浏览器的语言设置行为。
- **`重新通知`**（可选）：如果启用，当具有相同标签的通知替换上一条通知时，会再次提醒用户（声音/振动）。
- **`静默`**（可选）：如果启用，无论设备设置如何，通知都不会播放声音或触发振动。
- **`需要交互`**（可选）：如果启用，通知会保持活动状态，直到用户点击或将其关闭，而不是在几秒后自动关闭。这可以在桌面平台上提供与移动平台相同的行为。
- **`振动模式`**（可选）：随通知一起执行的振动模式。一个整数数组，表示以毫秒为单位的振动和静默交替时段。例如，`[200, 100, 200]` 表示振动 200ms、暂停 100ms，然后再振动 200ms。
- **`语言`**（可选）：通知内容的语言。
- **`时间戳`**（可选）：通知的时间戳。默认使用发送通知的时间。
- **`存活时间`**（可选）：指定当用户的浏览器或设备离线时，推送服务保留消息的时长。超过此时间后，通知将过期。值为 `0` 表示如果目标未连接，则立即丢弃该通知。默认为 1 天。
- **`紧急程度`**（可选）：推送服务是尝试立即投递通知，还是根据用户的节能偏好推迟投递。
- **`额外数据`**（可选）：要包含在推送消息负载中的其他自定义键值对。可用于包含可在通知点击事件中访问的额外信息。

#### 操作按钮选项

操作按钮在 **操作** 字段中配置。每个项支持：

- **`操作标识符`**（必需）：操作的标识符。当用户点击按钮时，该标识符会发送回 Home Assistant。
- **`标题`**（必需）：向用户显示的按钮标签。
- **`图标`**（可选）：用作此按钮图标的图像的 URL 或相对路径。最大尺寸为 128px × 128px。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作为 `html5.send_message`。基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: html5.send_message
  data:
    title: "Reminder"
    message: "Have you considered frogs?"
    icon: /static/icons/favicon-192x192.png
    badge: /static/images/notification-badge.png
    tag: message-group-1
    actions:
      - action: test-action
        title: 🆗 Click here!
    require_interaction: true
    vibrate:
      - 125
      - 75
      - 125
      - 275
      - 200
      - 275
      - 125
      - 75
      - 125
      - 275
      - 200
      - 600
      - 200
      - 600
  target:
    entity_id: notify.my_desktop
```

</details>

:::note
使用图像或图标 URL 的相对路径时，该路径会相对于 Home Assistant 实例的基础 URL 进行解析。
:::

### YAML 中的选项

- **`title`**（`string`，必需）：通知消息的标题。
- **`message`**（`string`，可选）：通知的消息正文。
- **`icon`**（`string`，可选）：用作通知主图标的图像的 URL 或相对路径。最大尺寸为 320px × 320px。
- **`badge`**（`string`，可选）：在移动平台上替换浏览器图标的小图像的 URL 或相对路径。最大尺寸为 96px × 96px。
- **`image`**（`string`，可选）：用于在通知主体中显示的较大图像的 URL 或相对路径。实验性支持；可能并非在所有平台上都会显示。
- **`tag`**（`string`，可选）：通知的标识符。发送具有相同标签的新通知会替换现有通知。如果未指定，则会为每个通知生成唯一的标签。
- **`actions`**（`list`，可选）：向通知添加操作按钮。当用户点击按钮时，会向 Home Assistant 发回一个事件。支持的操数量可能因平台而异。（[参见操作按钮选项](#action-button-options-in-yaml)）。
- **`dir`**（`string`，可选）：通知文字的方向。默认采用浏览器的语言设置行为。
- **`renotify`**（`boolean`，可选，默认 `false`）：如果启用，当具有相同标签的通知替换上一条通知时，会再次提醒用户（声音/振动）。
- **`silent`**（`boolean`，可选，默认 `false`）：如果启用，无论设备设置如何，通知都不会播放声音或触发振动。
- **`require_interaction`**（`boolean`，可选，默认 `false`）：如果启用，通知会保持活动状态，直到用户点击或将其关闭，而不是在几秒后自动关闭。这可以在桌面平台上提供与移动平台相同的行为。
- **`vibrate`**（`list`，可选）：随通知一起执行的振动模式。一个整数数组，表示以毫秒为单位的振动和静默交替时段。例如，`[200, 100, 200]` 表示振动 200ms、暂停 100ms，然后再振动 200ms。
- **`lang`**（`string`，可选）：通知内容的语言。
- **`timestamp`**（`string`，可选）：通知的时间戳。默认使用发送通知的时间。
- **`ttl`**（`map`，可选）：指定当用户的浏览器或设备离线时，推送服务保留消息的时长。超过此时间后，通知将过期。值为 `0` 表示如果目标未连接，则立即丢弃该通知。默认为 1 天。
- **`urgency`**（`string`，可选）：推送服务是尝试立即投递通知，还是根据用户的节能偏好推迟投递。
- **`data`**（`map`，可选）：要包含在推送消息负载中的其他自定义键值对。可用于包含可在通知点击事件中访问的额外信息。

#### YAML 中的操作按钮选项

操作按钮在 `actions` 字段中配置。每个项支持：

- **`action`**（`string`，必需）：操作的标识符。当用户点击按钮时，该标识符会发送回 Home Assistant。
- **`title`**（`string`，必需）：显示在按钮上的标签。
- **`icon`**（`string`，可选）：按钮图像的可选 URL 或相对路径。最大尺寸为 128px × 128px。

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

### 操作：发送带开门操作按钮的门铃响铃通知

如果门铃响起，接收带有摄像头快照的可操作通知。当您点击“开门”操作按钮时会打开门。

- **触发器**：门铃响起（`event.doorbell`）
- **动作**：HTML5 Push Notifications: Send message
  - **目标**：我的桌面（`notify.my_desktop`）
  - **标题**：`🔔 The doorbell rang.`
  - **消息**：`Someone is at the entrance door.`
  - **图标**：`/local/entrancecamera_snapshot.jpg`
  - **操作按钮**：
    - **操作标识符**：`open-door`
    - **标题**：`Open door`
  - **需要交互**：`True`
  - **存活时间**：`00:05:00`
  - **紧急程度**：高

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Send doorbell-rang notification to my desktop"
  triggers:
    - trigger: doorbell.rang
      target:
        entity_id: event.doorbell
  actions:
    - action: html5.send_message
      target:
        entity_id: notify.my_desktop
      data:
        title: 🔔 The doorbell rang.
        message: Someone is at the entrance door.
        icon: /local/entrancecamera_snapshot.jpg
        actions:
          - action: open-door
            title: Open door
        require_interaction: true
        ttl:
          minutes: 5
        urgency: high
```

</details>

- **触发器**：收到事件
  - **目标**：Pc event
  - **事件类型**：点击
- **条件**：模板
- **动作**：打开锁
  - **目标**：入口门

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Open entrance door when open-door action button is tapped"
  triggers:
    - trigger: event.received
      target:
        entity_id: event.pc
      options:
        event_type:
          - clicked
  conditions:
    - condition: template
      value_template: "{{ trigger.to_state.attributes.action == 'open-door'}}"
  actions:
    - action: lock.open
      target:
        entity_id: lock.entrance_door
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




- [关闭消息](/home-assistant/actions/html5.dismiss_message/)：关闭一条消息。

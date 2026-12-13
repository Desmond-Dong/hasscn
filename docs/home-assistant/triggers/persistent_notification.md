---
title: 持久通知
trigger: persistent_notification
domain: persistent_notification
description: 当添加、更新或移除持久通知时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - event
  - homeassistant
search: false
---

# 持久通知

当你希望自动化对 Home Assistant 在侧边栏 **通知** 下显示的通知做出反应时，**持久通知**（Persistent notification）触发器非常有用。例如，当有人登录失败时，Home Assistant 会添加一条通知。使用此触发器，你可以将该通知转发到手机，以免错过。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当** 部分，选择 **添加触发器**。
4. 搜索并选择 **持久通知** 触发器。
5. 可选：在 **通知 ID** 中，输入要响应的通知的 ID。
   - 留空以响应所有通知。
6. 在 **更新类型** 下，选择要响应的更改：**已添加**、**已移除** 或 **已更新**。
   - **current** 也在列表中，但它不会使触发器做出反应。详情请参阅[须知](#good-to-know)。
   - 默认情况下，**已添加** 和 **已移除** 处于选中状态。
7. 选择 **保存**。

### UI 中的选项

- **`Notification ID`**（可选）：要响应的通知的 ID。留空以响应所有通知。
- **`Update type`**（可选）：要响应的更改：
  - **added**：添加了一条新通知。
  - **updated**：再次添加了具有相同 ID 的通知，替换了现有通知。
  - **removed**：一条通知被关闭。
  - **current**：不会使触发器做出反应。详情请参阅[须知](#good-to-know)。

  默认为 **added** 和 **removed**。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，使用 `trigger: persistent_notification`。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: persistent_notification
  notification_id: http-login
  update_type:
    - added
    - updated
```

</details>

当 Home Assistant 添加或更新有关登录失败的通知时，此配置会运行。

### YAML 中的选项

- **`trigger`**（`string`，必需）：触发器类型。对于此触发器，使用 `persistent_notification`。
- **`notification_id`**（`string`，可选）：要响应的通知的 ID。如果省略，触发器将响应所有通知。
- **`update_type`**（`[string, list]`，可选）：要响应的更改。可以使用 `added`、`updated` 和 `removed`。也接受 `current`，但它不会使触发器做出反应。如果省略，触发器将响应所有更改。

## 须知

- 更新类型 **current** 不会使触发器做出反应。Home Assistant 仅使用它将当前通知列表发送到 UI。使用 **added** 来响应新通知。
- 当你添加一个 ID 已存在的通知时，它会替换现有通知。此时触发器会以更新类型 **updated** 做出反应，而不是 **added**。
- 当你一次性关闭所有通知时，触发器会为每条通知各做出一次反应。
- 触发器只对自动化启动之后的更改做出反应。Home Assistant 启动时，会在启动自动化之前设置集成。启动期间添加的通知不会使触发器做出反应。
- 有关此触发器传递给你的条件和动作的数据（例如 `trigger.notification.message`），请参阅[持久通知触发器](/home-assistant/docs/automation/trigger-data/#persistent-notification-triggers)。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

对于此触发器，使用[**创建持久通知**](/home-assistant/actions/persistent_notification.create/)动作创建一条通知，例如在 [![Open **设置** > **工具** > **动作** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/) 中。如果触发器具有 **通知 ID**，请在动作中使用相同的 ID。要测试 **removed**，请随后关闭该通知。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：登录尝试失败时发送通知

当有人登录 Home Assistant 失败，或某个应用发送了带有无效身份验证的请求时，Home Assistant 会添加一条 ID 为 `http-login`、标题为 **Login attempt failed** 的通知。如果再次发生，Home Assistant 会更新该通知。此自动化会将该通知的消息发送到你的手机。消息中包含请求来源的地址。

- **触发器**：持久通知
  - **通知 ID**：`http-login`
  - **更新类型**：**added** 和 **updated**
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）
  - **消息**：`{{ trigger.notification.message }}`

<details>
<summary>登录尝试失败时发送通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when a login attempt fails"
  triggers:
    - trigger: persistent_notification
      notification_id: http-login
      update_type:
        - added
        - updated
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "{{ trigger.notification.message }}"
```

</details>

</details>

## 仍然没有解决？

要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 **未触发** 的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖，说明你正在使用的触发器以及期望发生的情况，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。
:::







## 相关触发器

探索相关触发器：



- [收到手动事件](/home-assistant/triggers/event/)：当 Home Assistant 事件总线上触发某个事件时触发。




- [Home Assistant](/home-assistant/triggers/homeassistant/)：在 Home Assistant 启动或关闭时触发。

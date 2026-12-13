---
title: 收到手动事件
trigger: event
domain: homeassistant
description: 当 Home Assistant 事件总线上触发某个事件时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - event.received
  - homeassistant
  - state
search: false
---

# 收到手动事件

**收到手动事件**触发器（trigger）会在 Home Assistant 事件总线上发出某个命名事件时触发自动化（automation）。当某个集成（integration）、脚本（script）或 API 调用触发了内部事件，而您希望匹配事件类型、事件数据或触发该事件的用户时，可以使用它。

:::note
此触发器监听的是 Home Assistant 内部事件总线。它与[**收到事件**](/home-assistant/triggers/event.received/)触发器不同，后者是在物理事件实体（entity）——例如门铃或遥控器按钮——检测到某种事件类型时触发。如果您想对按钮按下或门铃响铃做出反应，请改用[**收到事件**](/home-assistant/triggers/event.received/)触发器。
:::

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要添加的触发器类型。
5. 选择**收到手动事件**。
6. 在**事件类型**中，输入您要匹配的事件名称。
7. 可选：在**事件数据**中，添加必须匹配的事件数据。
8. 可选：在**限制为以下用户触发的事件**下，选择一个用户。
9. 选择**保存**。

### 界面中的选项

- **`Event type`**：要监听的事件名称。
- **`Event data`**：可选的事件数据，触发器触发前必须匹配。
- **`Limit to events triggered by`**：可选的用户筛选。如果设置，只有该用户触发的事件才会匹配。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。



当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#event-triggers)。

在 YAML 中，使用 `trigger: event`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: event
  event_type: shopping_list_updated
```

</details>

当 `shopping_list_updated` 事件被触发时，此配置会运行。

### YAML 中的选项

YAML 支持匹配事件数据、完整的事件上下文、多种事件类型以及受限模板。

- **`trigger`**（`string`，必需）：触发器类型。对于此触发器，使用 `event`。
- **`event_type`**（`string`，必需）：要监听的事件类型。可以使用一个事件类型或事件类型列表。
- **`event_data`**（`map`，可选）：可选的事件数据，必须匹配。
- **`context`**（`map`，可选）：可选的事件上下文，必须匹配。在界面中，只能选择用户。

## 了解更多

- 此触发器监听 Home Assistant 事件总线上的事件。它不会监视实体状态（state）。
- 在 YAML 中，您可以使用一个事件类型或事件类型列表。
- 在界面中，您可以按用户限制触发器。在 YAML 中，您还可以匹配其他上下文字段。
- Home Assistant 不允许在此触发器中使用 `state_reported` 事件。
- `event_type`、`event_data` 和 `context` 中的[受限模板](/home-assistant/docs/templating/limited-templates/)仅在触发器设置时求值。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

对于此触发器，没有可更改的目标实体。要测试它，请从 [![Open **设置** > **工具** > **事件** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_events.svg)](https://my.home-assistant.io/redirect/tools_events/) 触发一个事件。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：购物清单变化时发送通知

如果您想知道购物清单何时发生变化，此自动化会监听相关事件并向您的手机发送消息。

- **触发器**：收到手动事件
- **事件类型**：`shopping_list_updated`
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>购物清单事件通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify me when the shopping list changes"
  triggers:
    - trigger: event
      event_type: shopping_list_updated
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The shopping list was updated."
```

</details>

</details>

### 自动化：自动化重新加载后刷新实体

如果您在测试时重新加载自动化，此自动化可以在重新加载事件触发后立即刷新一个实体。

- **触发器**：收到手动事件
- **事件类型**：`automation_reloaded`
- **动作**：更新实体

<details>
<summary>响应自动化重载事件的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Refresh an entity after automations reload"
  triggers:
    - trigger: event
      event_type: automation_reloaded
  actions:
    - action: homeassistant.update_entity
      target:
        entity_id: sensor.system_status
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



- [事件接收](/home-assistant/triggers/event.received/)：当一个或多个事件实体接收到匹配的事件类型时触发。




- [Home Assistant](/home-assistant/triggers/homeassistant/)：在 Home Assistant 启动或关闭时触发。




- [状态已更改](/home-assistant/triggers/state/)：当状态或某个属性发生更改时触发。

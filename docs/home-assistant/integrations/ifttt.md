---
title: IFTTT
ha_release: 0.8
ha_domain: ifttt
ha_category:
  - Web & data connectors
  - Other ecosystems
ha_iot_class: Cloud Push
ha_config_flow: true
ha_platforms:
  - alarm_control_panel
description: 在 Home Assistant 中设置 IFTTT 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

[IFTTT](https://ifttt.com) 是一项网络服务，允许用户创建简单的条件语句链，即所谓的"Applets"。通过 IFTTT 集成，你可以通过 **"Webhooks"** 服务（之前称为 **"Maker"** 频道）触发 applet。这需要 [Pro 计划](https://ifttt.com/plans)或更高版本。

## 前提条件

为了能够接收来自 IFTTT 的事件，你的 Home Assistant 实例需要可以从网络访问，并且你需要[配置](/home-assistant/integrations/homeassistant/#allowlist_external_urls)外部 URL，或者在 IFTTT 集成中使用你的 Nabu Casa 账户的 webhook URL。

## 配置

要将 IFTTT integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ifttt)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ifttt) 按钮。

- 搜索 **IFTTT** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

### 接收来自 IFTTT 的事件

从 IFTTT 传入的事件将作为 Home Assistant 中的事件提供，并以 `ifttt_webhook_received` 触发。在 IFTTT 配方 Body 部分中指定的数据将作为事件数据提供。你可以使用此事件来触发自动化。请使用 POST 作为方法。

例如，将 IFTTT webhook 的 body 设置为：

```json
{ "action": "call_service", "service": "light.turn_on", "entity_id": "light.living_room" }
```

然后，你需要使用以下自动化来处理传入的信息：

```yaml
automation:
- alias: "The optional automation alias"
  triggers:
    - trigger: event
      event_type: ifttt_webhook_received
      event_data:
        action: call_service  # the same action 'name' you used in the Body section of the IFTTT recipe
  actions:
    - action: '{{ trigger.event.data.service }}'
      target:
        entity_id: '{{ trigger.event.data.entity_id }}'

```

## 向 IFTTT 发送事件

```yaml
# Example configuration.yaml entry
ifttt:
  key: YOUR_API_KEY
```

`key` 是你的 API 密钥，可以通过查看 [Webhooks applet](https://ifttt.com/maker_webhooks/settings) 的 **Settings** 获得。它是你在 **My Applets** > **Webhooks** > **Settings** 下找到的 URL 的最后一部分（例如，https://maker.ifttt.com/use/MYAPIKEY）。
![Maker 频道的属性屏幕。](/home-assistant/images/integrations/ifttt/finding_key.png)

将密钥添加到你的 `configuration.yaml` 文件后，重启你的 Home Assistant 实例。这将加载 IFTTT 集成，并提供一个用于触发 IFTTT 中事件的动作。

:::important
重启服务器后，请务必留意控制台中以红色、白色或黄色显示的任何日志错误。
:::

### 多个 IFTTT 密钥

如果你有多个 IFTTT 用户，可以使用以下方式指定多个 IFTTT 密钥：

```yaml
# Example configuration.yaml entry
ifttt:
  key:
    YOUR_KEY_NAME1: YOUR_API_KEY1
    YOUR_KEY_NAME2: YOUR_API_KEY2
```

### 测试你的触发器

你可以使用 **Tools** 来测试你的 [Webhooks](https://ifttt.com/maker_webhooks) 触发器。为此，请前往 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)。选择 `IFTTT: Trigger` 作为动作，并填写以下值：

- **`event`**：要发送的事件的名称。
- **`value1`**：通过事件发送数据的通用字段。
- **`value2`**：通过事件发送数据的通用字段。
- **`value3`**：通过事件发送数据的通用字段。

当你的屏幕看起来像这样时，选择 **Perform action** 按钮。

![测试动作。](/home-assistant/images/integrations/ifttt/testing_service.png)

默认情况下，触发器会发送给 `configuration.yaml` 中的所有 API 密钥。如果你想将触发器发送到特定的密钥，请使用 `target` 字段：

| 字段    | 值                                                                            |
| --------| ----------------------------------------------------------------------------- |
| domain  | `ifttt`                                                                       |
| service | `trigger`                                                                     |
| data    | `{"event": "EventName", "value1": "Hello World", "target": "YOUR_KEY_NAME1"}` |

`target` 字段可以包含单个密钥名称或密钥名称列表。

### 设置 applet

按下 *Create* 按钮，然后在 **If This** 上点击 *Add*。搜索 *Webhooks*。
![创建 applet。](/home-assistant/images/integrations/ifttt/create_applet.png)

选择 *Webhooks* 服务。
![选择"Webhooks"服务。](/home-assistant/images/integrations/ifttt/setup_service.png)

选择 *Receive a web request*。
![接收网络请求。](/home-assistant/images/integrations/ifttt/choose_webhook_trigger.png)

你需要为发送到 IFTTT 的每个事件设置一个唯一的触发器。
![你需要为发送到 IFTTT 的每个事件设置一个唯一的触发器。](/home-assistant/images/integrations/ifttt/setup_trigger.png)

添加 *Then That* 动作。下面的示例向 IFTTT 移动应用发送通知，并将 `value1` 添加到消息中：
![通知"then that"动作示例。](/home-assistant/images/integrations/ifttt/setup_then_that.png)

```yaml
# Example configuration.yaml Automation entry
automation:
  alias: "Startup Notification"
  triggers:
    - trigger: homeassistant
      event: start
  actions:
    - action: ifttt.trigger
      data: {"event":"TestHA_Trigger", "value1":"Hello World!"}
```

IFTTT 也可以在脚本中与模板一起使用。以下是将上面的自动化拆分为使用变量和模板的自动化和脚本。

```yaml
# Example configuration.yaml Automation entry
automation:
  alias: "Startup Notification"
  triggers:
    - trigger: homeassistant
      event: start
  actions:
    - action: script.ifttt_notify
      data:
        value1: "HA Status:"
        value2: "{{ trigger.event.data.entity_id.split('_')[1] }} is "
        value3: "{{ trigger.event.data.to_state.state }}"
```

```yaml
#Example Script to send TestHA_Trigger to IFTTT but with some other data (homeassistant UP).
ifttt_notify:
  sequence:
    - action: ifttt.trigger
      data: {"event":"TestHA_Trigger", "value1":"{{ value1 }}", "value2":"{{ value2 }}", "value3":"{{ value3 }}"}
```

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## IFTTT 自动化示例

借助 IFTTT 触发动作，Home Assistant 中发生的任何事情都可以启动 IFTTT applet。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在 Home Assistant 启动时告知 IFTTT

每次 Home Assistant 启动时向 IFTTT 发送一个事件。在 IFTTT 中，一个针对 `home_assistant_started` 事件使用 **Webhooks** 触发器的 applet 随后可以向你发送通知。

- **触发器**：Home Assistant
  - **事件**：Start
- **动作**：IFTTT: Trigger
  - **事件**：`home_assistant_started`
  - **Value 1**：`Home Assistant is up and running`

<details>
<summary>Home Assistant 启动时通知 IFTTT 的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Tell IFTTT when Home Assistant starts"
  triggers:
    - trigger: homeassistant
      event: start
  actions:
    - action: ifttt.trigger
      data:
        event: home_assistant_started
        value1: "Home Assistant is up and running"
```

</details>

</details>

### 自动化：在前门打开时告知 IFTTT

当前门打开时向 IFTTT 发送一个事件，例如使用 IFTTT applet 将其记录到电子表格中。

- **触发器**：状态改变
  - **实体**：前门（`binary_sensor.front_door`）
  - **到**：Open
- **动作**：IFTTT: Trigger
  - **事件**：`front_door_opened`
  - **Value 1**：`Front door`

<details>
<summary>前门打开时通知 IFTTT 的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Tell IFTTT when the front door opens"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
  actions:
    - action: ifttt.trigger
      data:
        event: front_door_opened
        value1: "Front door"
```

</details>

</details>

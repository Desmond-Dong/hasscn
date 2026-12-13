---
title: IFTTT 报警控制面板
ha_release: 0.66
ha_domain: ifttt
related:
  - docs: /docs/configuration/
  - title: Configuration file
ha_category:
  - Web & data connectors
  - Other ecosystems
ha_iot_class: Cloud Push
ha_config_flow: true
ha_platforms:
  - alarm_control_panel
description: 如何将 IFTTT 控制的安全系统集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**IFTTT** 集成 允许你集成那些没有开放 API、但可以通过 [IFTTT](https://ifttt.com/explore) 控制的安全系统。

此 集成 依赖于 [IFTTT](/home-assistant/integrations/ifttt/) Home Assistant 集成。请参阅该集成文档进行设置。

:::note
需要注意的是，此平台完全依赖 IFTTT 来接收安全系统状态变化的更新。因此，此平台显示的是假定状态。
:::

## 配置

要启用此功能，请将以下行添加到你的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
ifttt:
  key: YOUR_WEBHOOK_KEY

alarm_control_panel:
  - platform: ifttt
    name: YOUR_ALARM_NAME
    code: YOUR_ALARM_CODE
    event_arm_away: YOUR_ARM_AWAY_EVENT
    event_arm_home: YOUR_ARM_HOME_EVENT
    event_arm_night: YOUR_ARM_NIGHT_EVENT
    event_disarm: YOUR_DISARM_EVENT
```

```yaml
name:
  description: 你的 Home Assistant 报警控制面板的名称。
  required: false
  type: string
code:
  description: 报警控制面板的代码。
  required: false
  type: string
code_arm_required:
  description: 如果为 true，则布防报警时需要提供代码。
  required: false
  type: boolean
  default: true
event_arm_away:
  description: 当状态设置为外出布防时调用的 IFTTT Webhook 事件。
  required: false
  type: string
  default: alarm_arm_away
event_arm_home:
  description: 当状态设置为在家布防时调用的 IFTTT Webhook 事件。
  required: false
  type: string
  default: alarm_arm_home
event_arm_night:
  description: 当状态设置为夜间布防时调用的 IFTTT Webhook 事件。
  required: false
  type: string
  default: alarm_arm_night
event_disarm:
  description: 当状态设置为撤防时调用的 IFTTT Webhook 事件。
  required: false
  type: string
  default: alarm_disarm
optimistic:
  description: 指定状态是由 ifttt.push_alarm_state 调用更新（false），还是可以立即设置（true）。
  required: false
  type: boolean
  default: false
```

:::warning
强烈不建议在未使用加密的情况下使用此平台；否则，你的 API 密码将通过 IFTTT Webhooks 以未加密的方式发送。建议[使用 Let's Encrypt 设置加密](/home-assistant/blog/2017-09-27-effortless-encryption-with-lets-encrypt-and-duckdns/)。
:::

### 必需的 IFTTT 小程序

接下来，你需要按下面列出的内容设置必需的 IFTTT 小程序。

此平台支持 `alarm_disarm`、`alarm_arm_away`、`alarm_arm_home` 和 `alarm_arm_night` 动作。对于这些动作中的每一个，都会触发一个 IFTTT Webhook。

为使此系统正常运行，必须设置以下 IFTTT 小程序。显然，如果你的报警设备不支持某些状态，则无需为这些状态提供小程序。

- **如果** Webhook 事件 `YOUR_DISARM_EVENT` 被调用，**则** 对报警系统撤防。
- **如果** Webhook 事件 `YOUR_ARM_HOME_EVENT` 被调用，**则** 将报警系统设置为在家布防。
- **如果** Webhook 事件 `YOUR_ARM_NIGHT_EVENT` 被调用，**则** 将报警系统设置为外出布防。
- **如果** Webhook 事件 `YOUR_DISARM_EVENT` 被调用，**则** 将报警系统设置为夜间布防。
- **如果** 报警系统已撤防，**则** 向 URL `https://HASS_URL/api/services/ifttt/push_alarm_state?api_password=API_PASSWORD` 执行 Webhook `POST` Web 请求，内容类型为 `application/json`，请求体为 `{"entity_id": "alarm_control_panel.DEVICE_NAME", "state": "disarmed"}`。
- **如果** 报警系统状态变为在家布防，**则** 向 URL `https://HASS_URL/api/services/ifttt/push_alarm_state?api_password=API_PASSWORD` 执行 Webhook `POST` Web 请求，内容类型为 `application/json`，请求体为 `{"entity_id": "alarm_control_panel.DEVICE_NAME", "state": "armed_home"}`。
- **如果** 报警系统状态变为外出布防，**则** 向 URL `https://HASS_URL/api/services/ifttt/push_alarm_state?api_password=API_PASSWORD` 执行 Webhook `POST` Web 请求，内容类型为 `application/json`，请求体为 `{"entity_id": "alarm_control_panel.DEVICE_NAME", "state": "armed_away"}`。
- **如果** 报警系统状态变为夜间布防，**则** 向 URL `https://HASS_URL/api/services/ifttt/push_alarm_state?api_password=API_PASSWORD` 执行 Webhook `POST` Web 请求，内容类型为 `application/json`，请求体为 `{"entity_id": "alarm_control_panel.DEVICE_NAME", "state": "armed_night"}`。

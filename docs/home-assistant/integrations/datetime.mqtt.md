---
title: MQTT 日期/时间
ha_release: 2026.5
ha_iot_class: Local Push
ha_domain: mqtt
ha_integration_type: service
ha_category:
  - DIY & makers
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@emontnemery'
  - '@jbouwh'
  - '@bdraco'
ha_platforms:
  - alarm_control_panel
  - binary_sensor
  - button
  - camera
  - climate
  - cover
  - date
  - datetime
  - device_tracker
  - diagnostics
  - event
  - fan
  - humidifier
  - image
  - infrared
  - lawn_mower
  - light
  - lock
  - notify
  - number
  - scene
  - select
  - sensor
  - siren
  - switch
  - text
  - time
  - update
  - vacuum
  - valve
  - water_heater
description: 有关如何在 Home Assistant 中通过 MQTT 与提供日期/时间控制功能的设备进行交互的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**MQTT 日期/时间**集成允许您集成那些提供用于设置日期和时间的控制功能的设备。

## 配置

MQTT date/time entity 可以通过以下方式设置：

- 通过在 UI 中[将 MQTT 设备添加为子条目](/home-assistant/integrations/mqtt/#configuration-via-subentries)。

- 通过[设备发现](/home-assistant/integrations/mqtt/#device-discovery-payload)，作为在设备的发现有效载荷中包含 `"platform": "{{ include.platform }}"`(`p`)的组件。
- 通过[单个组件发现](/home-assistant/integrations/mqtt/#single-component-discovery-payload)，在发现主题 `<discovery_prefix>/{{ include.platform }}/[<node_id>/]<object_id>/config` 上。

- [在 YAML 中手动配置](/home-assistant/integrations/mqtt/#manual-configured-mqtt-items)，将配置添加到您的 `configuration.yaml` 文件中，如下例所示。

以下配置变量适用于发现和 YAML。设备信息的设置方式取决于配置方法。请参阅 [MQTT 设备配置](/home-assistant/integrations/mqtt/#mqtt-device-configuration)。

更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
mqtt:
  - datetime:
      command_topic: command-topic
```

```yaml
availability:
  description: 用于接收可用性（在线/离线）更新的 MQTT 主题列表。不能与 `availability_topic` 一起使用。
  required: false
  type: list
  keys:
    payload_available:
      description: 表示可用状态的载荷。
      required: false
      type: string
      default: online
    payload_not_available:
      description: 表示不可用状态的载荷。
      required: false
      type: string
      default: offline
    topic:
      description: 用于接收可用性（在线/离线）更新的 MQTT 主题。
      required: true
      type: string
    value_template:
      description: "定义一个[模板](/home-assistant/docs/templating/#using-value-templates-with-mqtt)，用于从 `topic` 中提取设备的可用性。为了确定设备的可用性，该模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
      required: false
      type: template
availability_topic:
  description: 用于接收可用性（在线/离线）更新的 MQTT 主题。不能与 `availability` 一起使用。
  required: false
  type: string
availability_mode:
   description:  当配置了 `availability` 时，此项控制将实体设置为 `available` 所需的条件。有效值为 `all`、`any` 和 `latest`。如果设置为 `all`，则必须在所有已配置的可用性主题上都接收到 `payload_available` 后，实体才会被标记为在线。如果设置为 `any`，则只需在至少一个已配置的可用性主题上接收到 `payload_available`，实体就会被标记为在线。如果设置为 `latest`，则在任何已配置的可用性主题上最近接收到的 `payload_available` 或 `payload_not_available` 决定可用性。
   required: false
   type: string
   default: latest
availability_template:
  description: "定义一个[模板](/home-assistant/docs/templating/#using-value-templates-with-mqtt)，用于从 `availability_topic` 中提取设备的可用性。为了确定设备的可用性，该模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
  required: false
  type: template
command_template:
  description: 定义一个[模板](/home-assistant/docs/templating/#using-command-templates-with-mqtt)，用于生成发送到 `command_topic` 的载荷。
  required: false
  type: template
command_topic:
  description: 用于发布以 ISO 格式（UTC 时区）设置的日期/时间值的 MQTT 主题。使用 `command_template` 选项可以渲染为其他格式。
  required: true
  type: string
default_entity_id:
  description: 使用 `default_entity_id` 而不是名称来自动生成实体 ID。例如，`datetime.foobar`。在不使用 `unique_id` 的情况下，如果该实体 ID 可用，实体 ID 将在重启或重新加载时更新。如果该实体 ID 已存在，则会在创建时附加一个数字。在使用 `unique_id` 的情况下，`default_entity_id` 仅在实体首次添加时使用。设置后，如果实体被删除后重新添加，此项将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体立即启用并可用。设置为 `false` 时，Home Assistant 会将该实体添加为已禁用状态。已禁用的实体没有状态，在[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，您无法在自动化或仪表盘中使用它。
  required: false
  type: boolean
  default: true
encoding:
  description: 用于接收载荷和发布消息的编码。设置为 `""` 可禁用对传入载荷的解码。
  required: false
  type: string
  default: "utf-8"
entity_category:
  description: 实体的[类别](https://contributors.home-assistant.io/core/entities/entity-class/#generic-properties)。
  required: false
  type: string
entity_picture:
  description: "实体的图片 URL。"
  required: false
  type: string
json_attributes_template:
  description: "定义一个[模板](/home-assistant/docs/templating/#using-value-templates-with-mqtt)，用于从在 `json_attributes_topic` 上接收到的消息中提取 JSON 字典。"
  required: false
  type: template
json_attributes_topic:
  description: 用于接收 JSON 字典载荷以设置实体属性的 MQTT 主题。当在此主题上接收到消息时，将隐含对当前日期/时间状态执行 `force_update`。
  required: false
  type: string
message_expiry_interval:
  description: "控制 Home Assistant 发送的排队或保留消息在代理（broker）上为离线订阅者保留的时长。此选项可防止代理保留过期的消息。此选项的期望值是一个 JSON 映射，例如 `{\"days\": 1, \"hours\": 2, \"minutes\": 20, \"seconds\": 30}` 或 `{\"seconds\": 3600}`。"
  required: false
  type: map
  keys:
    days:
      description: "发布的消息为离线订阅者排队或保留的天数。"
      required: false
      type: integer
    hours:
      description: "发布的消息为离线订阅者排队或保留的小时数。"
      required: false
      type: integer
    minutes:
      description: "发布的消息为离线订阅者排队或保留的分钟数。"
      required: false
      type: integer
    seconds:
      description: "发布的消息为离线订阅者排队或保留的秒数。"
      required: false
      type: integer
name:
  description: 日期/时间实体的名称。如果只有设备名称相关，可以设置为 `null`。
  required: false
  type: string
  default: "MQTT Date/Time"
platform:
  description: 必须为 `datetime`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload)中允许且必需。
  required: true
  type: string
qos:
  description: 接收和发布消息时使用的最大 QoS 级别。
  required: false
  type: integer
  default: 0
retain:
  description: 发布的消息是否应带有 retain 标志。
  required: false
  type: boolean
  default: false
state_topic:
  description: "用于接收日期/时间状态更新的 MQTT 主题。日期状态更新应包含可解析的日期字符串，例如 '2025-12-01' 或 '1 March 2025'。如果传入的是时间结构，则将使用当前日期。可以与 `value_template` 一起使用，将传入的载荷渲染为可解析的日期/时间字符串表达式。该表达式必须包含时区，但如果设置了 `timezone` 选项，则必须省略时区。如有需要，可以使用 `value_template` 选项定义一个渲染为有效日期/时间结构的模板。"
  required: false
  type: string
timezone:
  description: "设置为一个有效的 [IANA 时区标识符](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)。如果日期/时间结构通过状态更新提供时区信息，则不要设置此选项。"
  required: false
  type: string
unique_id:
  description: 唯一标识此日期/时间实体的 ID。如果两个日期/时间实体具有相同的唯一 ID，Home Assistant 将引发异常。在基于设备的发现中使用时为必需项。
  required: false
  type: string
value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/#using-value-templates-with-mqtt)，用于从在 `state_topic` 上接收到的载荷中提取日期/时间状态值。"
  required: false
  type: template
```

:::important
请确保您的主题完全匹配。`some-topic/` 和 `some-topic` 是不同的主题。
:::

## 示例

这是一个手动配置的 MQTT `datetime` 项的示例。

```yaml
# Example configuration.yaml entry
mqtt:
  - datetime:
      name: "Scheduled task"
      icon: mdi:ab-testing
      command_topic: "date_selector/set"
      state_topic: "date_selector/state"
```

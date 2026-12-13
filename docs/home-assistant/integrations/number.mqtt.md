---
title: MQTT 数字（Number）
ha_release: 2021.2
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
description: 在 Home Assistant 中通过 MQTT 与暴露数字（Number）的设备进行交互的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**MQTT 数字（Number）** 集成 集成允许您将通过 MQTT 暴露配置选项的设备作为数字（Number）集成到 Home Assistant 中。每当在配置的 `topic` 下收到消息时，Home Assistant 中的数字实体都会更新，反之亦然，从而保持设备与 Home Assistant 同步。

## 配置

MQTT number entity 可以通过以下方式设置：

- 通过在 UI 中[将 MQTT 设备添加为子条目](/home-assistant/integrations/mqtt/#configuration-via-subentries)。

- 通过[设备发现](/home-assistant/integrations/mqtt/#device-discovery-payload)，作为在设备的发现有效载荷中包含 `"platform": "{{ include.platform }}"`(`p`)的组件。
- 通过[单个组件发现](/home-assistant/integrations/mqtt/#single-component-discovery-payload)，在发现主题 `<discovery_prefix>/{{ include.platform }}/[<node_id>/]<object_id>/config` 上。

- [在 YAML 中手动配置](/home-assistant/integrations/mqtt/#manual-configured-mqtt-items)，将配置添加到您的 `configuration.yaml` 文件中，如下例所示。

以下配置变量适用于发现和 YAML。设备信息的设置方式取决于配置方法。请参阅 [MQTT 设备配置](/home-assistant/integrations/mqtt/#mqtt-device-configuration)。

更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
mqtt:
  - number:
      command_topic: my-device/threshold
```

```yaml
availability:
  description: 用于接收可用性（在线/离线）更新的 MQTT 主题列表。不能与 `availability_topic` 一起使用。
  required: false
  type: list
  keys:
    payload_available:
      description: 表示可用状态的有效载荷。
      required: false
      type: string
      default: online
    payload_not_available:
      description: 表示不可用状态的有效载荷。
      required: false
      type: string
      default: offline
    topic:
      description: 用于接收可用性（在线/离线）更新的 MQTT 主题。
      required: true
      type: string
availability_topic:
  description: 用于接收可用性（在线/离线）更新的 MQTT 主题。不能与 `availability` 一起使用。
  required: false
  type: string
availability_mode:
   description: 当配置了 `availability` 时，此项控制将实体设置为 `available` 所需的条件。有效值为 `all`、`any` 和 `latest`。如果设置为 `all`，则必须在所有已配置的可用性主题上收到 `payload_available` 后，实体才会被标记为在线。如果设置为 `any`，则只需在至少一个已配置的可用性主题上收到 `payload_available`，实体就会被标记为在线。如果设置为 `latest`，则在任何已配置的可用性主题上最后收到的 `payload_available` 或 `payload_not_available` 决定可用性。
   required: false
   type: string
   default: latest
command_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于生成发送到 `command_topic` 的有效载荷。
  required: false
  type: template
command_topic:
  description: 用于发布更改数字的命令的 MQTT 主题。
  required: true
  type: string
default_entity_id:
  description: 使用 `default_entity_id` 代替名称来自动生成实体 ID。例如，`number.foobar`。在不使用 `unique_id` 的情况下，如果该实体 ID 可用，实体 ID 将在重启或重新加载时更新。如果该实体 ID 已存在，则会在末尾加上数字来创建实体 ID。在与 `unique_id` 一起使用时，`default_entity_id` 仅在实体首次添加时使用。设置后，如果实体被删除并重新添加，此项将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
device_class:
  description: 数字的[类型/类别](/home-assistant/integrations/number/#device-class)。`device_class` 可以为 `null`。
  required: false
  type: device_class
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体立即启用并可用。设置为 `false` 时，Home Assistant 会将该实体添加为已禁用。已禁用的实体没有状态，在您[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，无法在自动化或仪表盘中使用。
  required: false
  type: boolean
  default: true
encoding:
  description: 接收和发布的消息有效载荷的编码。设置为 `""` 可禁用对传入有效载荷的解码。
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
icon:
  description: 实体的[图标](/home-assistant/integrations/homeassistant/#icon)。
  required: false
  type: icon
json_attributes_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从在 `json_attributes_topic` 上收到的消息中提取 JSON 字典。"
  required: false
  type: template
json_attributes_topic:
  description: 用于接收 JSON 字典有效载荷并将其设置为数字属性的 MQTT 主题。当在此主题上收到消息时，隐含对当前数字状态进行 `force_update`。
  required: false
  type: string
min:
  description: 最小值。
  required: false
  type: float
  default: 1
max:
  description: 最大值。
  required: false
  type: float
  default: 100
message_expiry_interval:
  description: "控制 Home Assistant 发送的排队或保留消息在代理（broker）中为离线订阅者保留的时间。此选项可防止代理保留过期的消息。此选项的期望值是一个 JSON 映射，例如 `{\"days\": 1, \"hours\": 2, \"minutes\": 20, \"seconds\": 30}` 或 `{\"seconds\": 3600}`。"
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
mode:
  description: 控制数字在 UI 中的显示方式。可以设置为 `box` 或 `slider` 以强制指定显示模式。
  required: false
  type: string
  default: '"auto"'
name:
  description: 数字（Number）的名称。如果只有设备名称相关，可以设置为 `null`。
  required: false
  type: string
optimistic:
  description: 定义数字是否以乐观模式工作的标志。
  required: false
  type: boolean
  default: "`true` if no `state_topic` defined, else `false`."
payload_reset:
  description: 一个特殊的有效载荷，当在 `state_topic` 上收到时，会将状态重置为 `unknown`。
  required: false
  type: string
  default: '"None"'
platform:
  description: 必须为 `number`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload)中允许且必需。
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
  description: 用于接收数字值的 MQTT 主题。空的有效载荷将被忽略。
  required: false
  type: string
step:
  description: 步进值。最小值为 `0.001`。
  required: false
  type: float
  default: 1
unique_id:
  description: 唯一标识此数字（Number）的 ID。如果两个数字具有相同的唯一 ID，Home Assistant 将引发异常。在基于设备的发现中使用时为必需项。
  required: false
  type: string
unit_of_measurement:
  description: 定义数字的测量单位（如有）。设置 `device_class` 时，单位必须是[该设备类别列出的单位](/home-assistant/integrations/number/#list-of-available-device-classes)之一。`unit_of_measurement` 可以为 `null`。
  required: false
  type: string
value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于提取值。"
  required: false
  type: template
visible_by_default:
  description: 控制此实体是否默认可见。设置为 false 时，实体将被隐藏，不会出现在仪表盘上，直到您在其设置中手动将其设为可见。
  required: false
  type: boolean
  default: true
```

:::important
请确保您的主题完全匹配。`some-topic/` 和 `some-topic` 是不同的主题。
:::

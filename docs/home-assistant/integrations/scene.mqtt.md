---
title: MQTT 场景
ha_release: 2020.12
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
description: 如何将 MQTT 场景集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**MQTT 场景**集成 集成让您可以控制支持 MQTT 的场景。

## 配置

MQTT scene entity 可以通过以下方式设置：

- 通过[设备发现](/home-assistant/integrations/mqtt/#device-discovery-payload)，作为在设备的发现有效载荷中包含 `"platform": "{{ include.platform }}"`(`p`)的组件。
- 通过[单个组件发现](/home-assistant/integrations/mqtt/#single-component-discovery-payload)，在发现主题 `<discovery_prefix>/{{ include.platform }}/[<node_id>/]<object_id>/config` 上。

- [在 YAML 中手动配置](/home-assistant/integrations/mqtt/#manual-configured-mqtt-items)，将配置添加到您的 `configuration.yaml` 文件中，如下例所示。

以下配置变量适用于发现和 YAML。设备信息的设置方式取决于配置方法。请参阅 [MQTT 设备配置](/home-assistant/integrations/mqtt/#mqtt-device-configuration)。

更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
mqtt:
  - scene:
      command_topic: zigbee2mqtt/living_room_group/set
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
      description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `topic` 中提取设备的可用性。为了确定设备的可用性，该模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
      required: false
      type: template
availability_mode:
  description: 当配置了 `availability` 时，此项控制将实体设置为 `available` 所需的条件。有效值为 `all`、`any` 和 `latest`。如果设置为 `all`，则必须在所有已配置的可用性主题上都接收到 `payload_available` 后，实体才会被标记为在线。如果设置为 `any`，则只需在至少一个已配置的可用性主题上接收到 `payload_available`，实体就会被标记为在线。如果设置为 `latest`，则在任意已配置的可用性主题上最后接收到的 `payload_available` 或 `payload_not_available` 将决定实体的可用性。
  required: false
  type: string
  default: latest
availability_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `availability_topic` 中提取设备的可用性。为了确定设备的可用性，该模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
  required: false
  type: template
availability_topic:
  description: 用于接收可用性（在线/离线）更新的 MQTT 主题。不能与 `availability` 一起使用。
  required: false
  type: string
command_topic:
  description: 用于发布 `payload_on` 以激活场景的 MQTT 主题。
  required: false
  type: string
default_entity_id:
  description: 使用 `default_entity_id` 代替名称来自动生成实体 ID。例如，`scene.foobar`。在不使用 `unique_id` 的情况下，如果该实体 ID 可用，实体 ID 将在重启或重新加载时更新。如果该实体 ID 已存在，则会在末尾加上数字创建实体 ID。在与 `unique_id` 一起使用时，`default_entity_id` 仅在实体首次添加时使用。设置后，如果实体被删除并重新添加，这将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体立即启用并可用。设置为 `false` 时，Home Assistant 会将该实体添加为禁用状态。禁用的实体没有状态，在您[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，无法在自动化或仪表盘中使用。
  required: false
  type: boolean
  default: true
entity_category:
  description: 实体的[类别](https://contributors.home-assistant.io/core/entities/entity-class/#generic-properties)。
  required: false
  type: string
entity_picture:
  description: "实体的图片 URL。"
  required: false
  type: string
encoding:
  description: 发布消息的编码。
  required: false
  type: string
  default: "utf-8"
icon:
  description: 场景的图标。
  required: false
  type: icon
json_attributes_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从在 `json_attributes_topic` 上接收到的消息中提取 JSON 字典。使用示例可参见 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-template-configuration)文档。"
  required: false
  type: template
json_attributes_topic:
  description: 用于接收 JSON 字典载荷并将其设置为传感器属性的 MQTT 主题。使用示例可参见 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/#json-attributes-topic-configuration)文档。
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
  description: 显示此场景时使用的名称。
  required: false
  type: string
  default: MQTT Scene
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
payload_on:
  description: 激活 MQTT 场景时将发送到 `command_topic` 的载荷。
  required: false
  type: string
  default: "ON"
platform:
  description: 必须为 `scene`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload)中允许且必需。
  required: true
  type: string
qos:
  description: 接收和发布消息时使用的最大 QoS 等级。
  required: false
  type: integer
  default: 0
retain:
  description: 发布的消息是否应带有保留（retain）标志。
  required: false
  type: boolean
  default: false
unique_id:
  description: 唯一标识此场景实体的 ID。如果两个场景具有相同的唯一 ID，Home Assistant 将引发异常。在基于设备的发现中使用时为必需项。
  required: false
  type: string
visible_by_default:
  description: 控制此实体是否默认可见。设置为 false 时，实体将被隐藏，不会显示在仪表盘上，直到您在其设置中手动将其设为可见。
  required: false
  type: boolean
  default: true
```

:::important
请确保您的主题完全匹配。`some-topic/` 和 `some-topic` 是不同的主题。
:::

## 示例

在本节中，您将找到一些关于如何使用 MQTT 场景的实际示例。

### 完整配置

下面的示例展示了一个场景的完整配置。

```yaml
# Example configuration.yaml entry
mqtt:
  - scene:
      unique_id: living_room_party_scene
      name: "Party Scene"
      command_topic: "home/living_room/party_scene/set"
      availability:
        - topic: "home/living_room/party_scene/available"
      payload_on: "ON"
      qos: 0
      retain: true
      device:
        name: "Living Room"
        identifiers: "livingroom_lights"
```

### 使用 JSON 载荷

下面的示例展示了一个使用 JSON 载荷的配置。

```yaml
# Example configuration.yaml entry
mqtt:
  - scene:
      name: Living Room Blue Scene
      unique_id: living_room_blue_scene
      command_topic: "home/living_room/set"
      payload_on: '{"activate_scene": "Blue Scene"}'
```

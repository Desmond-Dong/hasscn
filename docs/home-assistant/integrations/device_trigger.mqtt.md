---
title: MQTT 设备触发器
ha_release: 0.106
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
description: 关于如何在 Home Assistant 中集成 MQTT 设备触发器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# MQTT 设备触发器

**MQTT 设备触发器** 集成 使用 MQTT 消息负载来生成设备触发器事件。

对于按钮和遥控器而言，MQTT 设备触发器是比[二进制传感器](/home-assistant/integrations/binary_sensor.mqtt/)更好的选择。

## 配置

MQTT device trigger 可以通过以下方式设置：

- 通过[设备发现](/home-assistant/integrations/mqtt/#device-discovery-payload)，作为在设备的发现有效载荷中包含 `"platform": "{{ include.platform }}"`(`p`)的组件。
- 通过[单个组件发现](/home-assistant/integrations/mqtt/#single-component-discovery-payload)，在发现主题 `<discovery_prefix>/{{ include.platform }}/[<node_id>/]<object_id>/config` 上。

以下配置变量适用于发现。设备信息的设置方式取决于配置方法。请参阅 [MQTT 设备配置](/home-assistant/integrations/mqtt/#mqtt-device-configuration)。

不支持通过 `configuration.yaml` 手动设置。请注意，每个唯一的发现主题只能定义一个触发器。另请注意，`type` 和 `subtype` 的组合对于设备来说应当是唯一的。

```yaml
automation_type:
  description: 自动化类型，必须为 'trigger'。
  required: true
  type: string
payload:
  description: 可选负载，用于匹配通过该主题发送的负载。
  required: false
  type: string
platform:
  description: 必须为 `device_automation`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload)中允许且必需。
  required: true
  type: string
qos:
  description: 接收和发布消息时使用的最大 QoS 级别。
  required: false
  type: integer
  default: 0
topic:
  description: 订阅以接收触发器事件的 MQTT 主题。
  required: true
  type: string
type:
  description: "触发器的类型，例如 `button_short_press`。前端支持的条目：`button_short_press`、`button_short_release`、`button_long_press`、`button_long_release`、`button_double_press`、`button_triple_press`、`button_quadruple_press`、`button_quintuple_press`。如果设置为不支持的值，将渲染为 `subtype type`，例如当 `type` 设置为 `spammed`、`subtype` 设置为 `button_1` 时，渲染为 `button_1 spammed`"
  required: true
  type: string
subtype:
  description: "触发器的子类型，例如 `button_1`。前端支持的条目：`turn_on`、`turn_off`、`button_1`、`button_2`、`button_3`、`button_4`、`button_5`、`button_6`。如果设置为不支持的值，将渲染为 `subtype type`，例如当 `type` 设置为 `button_short_press`、`subtype` 设置为 `left_button` 时，渲染为 `left_button pressed`"
  required: true
  type: string
{% include integrations/mqtt_device.md item="device trigger" required=true unique_id=false %}
value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)来提取值。"
  required: false
  type: template
```

### 示例

以下展示了定义具有两个触发器的遥控器类型设备的完整示例：“左箭头单击”和“右箭头单击”。

请注意，不必在每条消息中提供完整的设备信息，但用于标识的信息（示例中的 `identifier`）必须相同。

#### 左箭头单击配置

- 发现主题：`homeassistant/device_automation/0x90fd9ffffedf1266/action_arrow_left_click/config`
- 发现负载：

  ```json
  {
      "automation_type": "trigger",
      "type": "action",
      "subtype": "arrow_left_click",
      "payload": "arrow_left_click",
      "topic": "zigbee2mqtt/0x90fd9ffffedf1266/action",
      "device": {
          "identifiers": [
              "zigbee2mqtt_0x90fd9ffffedf1266"
          ],
          "name": "0x90fd9ffffedf1266",
          "sw_version": "Zigbee2MQTT 1.14.0",
          "model": "TRADFRI remote control (E1524/E1810)",
          "manufacturer": "IKEA"
      }
  }
  ```

- 触发器主题：`zigbee2mqtt/0x90fd9ffffedf1266/action`
- 触发器负载：`arrow_left_click`

#### 右箭头单击配置

- 发现主题：`homeassistant/device_automation/0x90fd9ffffedf1266/action_arrow_right_click/config`
- 发现负载：

  ```json
  {
      "automation_type": "trigger",
      "type": "action",
      "subtype": "arrow_right_click",
      "payload": "arrow_right_click",
      "topic": "zigbee2mqtt/0x90fd9ffffedf1266/action",
      "device": {
          "identifiers": [
              "zigbee2mqtt_0x90fd9ffffedf1266"
          ]
      }
  }
  ```

- 触发器主题：`zigbee2mqtt/0x90fd9ffffedf1266/action`
- 触发器负载：`arrow_right_click`

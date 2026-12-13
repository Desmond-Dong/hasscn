---
title: London Underground
ha_release: 0.49
ha_domain: london_underground
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_integration_type: service
ha_category:
  - Public transport
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@jpbede'
ha_platforms:
  - sensor
description: 在 Home Assistant 中显示伦敦地铁及地上铁线路的当前状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# London Underground

**London Underground** 集成 集成将显示伦敦地铁线路的状态，以及地上铁（overground）线路和 DLR。

线路可能报告的状态有 20 种：
- `Special Service`
- `Closed`
- `Suspended`
- `Part Suspended`
- `Planned Closure`
- `Part Closure`
- `Severe Delays`
- `Reduced Service`
- `Bus Service`
- `Minor Delays`
- `Good Service`
- `Part Closed`
- `Exit Only`
- `No Step Free Access`
- `Change of frequency`
- `Diverted`
- `Not Running`
- `Issues Reported`
- `No Issues`
- `Information`
- `No Service`

每条线路还有一个关联的 `Description` 属性，以自由文本描述任何问题——这有助于向用户发送通知。

## 配置

要将 London Underground service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=london_underground)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=london_underground) 按钮。

- 搜索 **London Underground** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`line`**：要监控的线路列表

### 自动化示例：

此自动化在 Victoria 线的状态变为某个重要状态时触发，并且恰好在通勤时间开始之前。为避免骚扰，它仅在通勤者早上在家或晚上离家时运行。

```yaml
alias: Notify Paulus if there are issues on the Victoria line
mode: single
triggers:
  - entity_id:
      - sensor.victoria
    trigger: state
  - at: "08:00:00"
    trigger: time
  - at: "16:30:00"
    trigger: time
conditions:
  - condition: not
    alias: If Victoria is NOT reporting minor delays or good service
    conditions:
      - condition: or
        conditions:
          - condition: state
            entity_id: sensor.victoria
            state: Good Service
          - condition: state
            entity_id: sensor.victoria
            state: Minor Delays
          - condition: state
            entity_id: sensor.victoria
            state: unavailable
          - condition: state
            entity_id: sensor.victoria
            state: unknown
  - condition: or
    alias: If Paulus at Home in the morning OR away in the afternoon
    conditions:
      - condition: and
        alias: If Paulus at home in the morning
        conditions:
          - condition: time
            before: "14:00:00"
            after: "07:00:00"
          - condition: state
            entity_id: person.paulus
            state: home
      - condition: and
        alias: If Paulus away in the afternoon
        conditions:
          - condition: time
            before: "19:00:00"
            after: "13:00:00"
          - condition: state
            entity_id: person.paulus
            state: home
actions:
  - data:
      title: "{{'Victoria Line: ' + states.sensor.victoria.state}}"
      message: "{{states.sensor.victoria.attributes.Description}}"
    action: notify.send_message
    target:
      entity_id: notify.my_device

```

数据由 TfL Open Data [TFL](https://api.tfl.gov.uk/) 提供。

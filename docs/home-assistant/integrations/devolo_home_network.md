---
title: devolo Home Network
ha_release: 2021.12
ha_domain: devolo_home_network
ha_integration_type: device
ha_category:
  - Routers & network
ha_iot_class: Local Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@2Fake'
  - '@Shutgun'
ha_platforms:
  - binary_sensor
  - button
  - device_tracker
  - diagnostics
  - image
  - sensor
  - switch
  - update
description: 将 devolo Home Network 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# devolo Home Network

**devolo Home Network** 集成允许您监控和控制您的 [devolo](https://www.devolo.global) PLC 网络。根据您添加到 Home Assistant 的设备，可以实现不同的用例。大致上，您可以将设备分为 Wi-Fi 设备和非 Wi-Fi 设备。非 Wi-Fi 设备在监控 PLC 网络方面的功能或多或少有所限制。而 Wi-Fi 设备则可以帮助进行在场检测（presence detection）以及远程控制您的访客 Wi-Fi。有关详细信息，请继续阅读[实体](#entities)部分，并查看[支持的设备](#supported-devolo-devices)。

## 配置

要将 devolo Home Network device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=devolo_home_network)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=devolo_home_network) 按钮。

- 搜索 **devolo Home Network** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`IP address`**：您的 devolo Home Network 设备的 IP 地址。可以在设备仪表盘上的 devolo Home Network App 中找到。

## 实体

目前，Home Assistant 中支持以下实体。

### 二进制传感器

- 连接到路由器的设备
  - 每 5 分钟更新一次
  - [默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)，因为它通常很少变化

### 按钮

- 通过让 PLC 设备的 LED 闪烁 2 分钟来识别该设备
- 在 PLC 设备上开始配对
- 重启设备
- 启动 WPS

### 图像

- 您的访客 Wi-Fi 凭据的二维码
  - 检测到变化时每 15 秒更新一次
  - 默认启用

### 在场检测

- 检测连接到主 Wi-Fi 或访客 Wi-Fi 的设备的在场情况
  - 每 15 秒更新一次
  - 自动将新设备添加为禁用的实体，除非通过系统选项禁用此功能

### 传感器

- 已连接的 Wi-Fi 客户端数量
  - 每 15 秒更新一次
  - 默认启用
- 邻近 Wi-Fi 网络的数量
  - 每 5 分钟更新一次
  - 默认禁用，因为其运行时间较长
- 同一 PLC 网络中 PLC 设备的数量
  - 每 5 分钟更新一次
  - 默认禁用，因为它通常很少变化
- PLC PHY 速率
  - 每 5 分钟更新一次
  - 与连接到路由器的设备之间的 PHY 速率默认启用。所有其他设备之间的 PHY 速率默认禁用。
- 设备上次重启时间
  - 每 15 秒更新一次
  - 默认禁用，因为对大多数用户来说意义不大。

### 开关

- 开启/关闭访客 Wi-Fi
  - 默认启用
- 开启/关闭设备 LED
  - 默认启用

### 更新

- 更新设备的固件。
  - 默认启用，但只有在设备上启用了定期检查时才会给出结果。

## 支持的 devolo 设备

支持的 devolo 设备列表取决于设备固件和设备功能。以下设备在运行固件 5.6.0 时经过了测试：

- Magic 2 WiFi 6 next
- Magic 2 WiFi 6
- Magic 2 WiFi next
- Magic 2 WiFi 2-1
- Magic 1 WiFi mini
- Magic 1 WiFi 2-1
- WiFi 6 Repeater 5400
- WiFi 6 Repeater 3000
- WiFi Repeater+ ac
- dLAN 1200+ WiFi ac
- dLAN 550+ Wifi
- dLAN 550 WiFi

从固件 7.10 开始，只要支持相应的实体，以下不带 Wi-Fi 的设备也可以使用：

- Magic 2 LAN triple
- Magic 2 DinRail
- Magic 2 LAN 1-1
- Magic 1 LAN 1-1
- Gigabridge

## 已知限制

此集成仅支持使用 devolo Home Network App 所使用的 API。设备网站通常提供额外的功能。然而，这些功能无法通过 API 使用，因此在 devolo 将它们添加到 API 之前无法获得支持。

## 故障排除

### Gigabridge

devolo Gigabridge 是唯一带有默认密码的设备。然而，在出厂默认状态下，该密码似乎适用于设备网站，但不适用于 API。如果您通过网站为设备设置新密码，则该密码会同时应用于两者，集成即可开始工作。即使再次使用相同的密码也可以。

## 自动化示例

### 在失去配对时重启 PLC 设备

PLC 网络有时不太稳定。为了恢复网络的状态，如果 PLC 设备的数量低于预期，有时重启连接到路由器的 PLC 设备是个好主意。如果您应用此自动化，请记住设备可能处于待机状态。在此示例中，预期设备数量为 3。

```yaml
alias: "PLC Feeder Restart"
description: "Restart device connected to the router if number of PLC devices is unexpected low"
triggers:
  - trigger: numeric_state
    entity_id:
      - sensor.devolo_001_connected_plc_devices  # Replace with your device's sensor
    for:
      hours: 0
      minutes: 10
      seconds: 0
    below: 3
actions:
  - action: button.press
    target:
      entity_id: button.devolo_001_restart_device  # Replace with your device's button
```

### 数据速率下降时通知

电线上的噪声会显著干扰 PLC 数据速率。在速率下降附近的通知可以帮助识别导致下降的操作。以下示例以 25% 作为阈值。

```yaml
alias: "PLC data rate"
description: "PLC data rate dropped more than 25%"
triggers:
  - entity_id:
      - sensor.devolo_001_plc_downlink_phy_rate_devolo_002  # Replace with your device's sensors
      - sensor.devolo_001_plc_uplink_phy_rate_devolo_002
    trigger: state
conditions:
  - condition: template
    value_template: >-
      # Checks if new value is less than 75% of previous value
      {{ (trigger.to_state.state|float / trigger.from_state.state|float) < 0.75 }}
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: >-
        PLC data rate of {{ trigger.to_state.name }} dropped to {{
        trigger.to_state.state }}
        {{trigger.to_state.attributes.unit_of_measurement}}
      title: PLC data rate dropped
```

### 按时间段启用访客 Wi-Fi

您可能希望只在白天开放访客 Wi-Fi，而在夜间将其关闭。

```yaml
alias: "Toggle guest Wi-Fi"
description: "Turn Guest Wi-Fi on and off"
triggers:
  - trigger: time
    at:
    - "08:00:00"
    - "17:00:00"
actions:
  - action: switch.toggle
    target:
      entity_id: switch.devolo_001_enable_guest_wifi  # Replace with your device's switch
```

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

### 从 Home Assistant 中移除集成实例

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择集成卡片。
2. 在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择**删除**。
   - 根据集成的不同，条目会列在以下标题之一下方：
     - **设备**
     - **集线器**
     - **服务**
     - **集成条目**
3. 要确认，请选择**删除**。
   - Home Assistant 还会删除该条目的设备和实体。
4. 如果 Home Assistant 要求你重启，请[重启 Home Assistant](/home-assistant/common-tasks/general/restarting/#restarting-home-assistant)。
5. 如果 Home Assistant 询问是否也删除应用凭据，请选择**移除**或**保留**。
   - 如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。
   - 要稍后删除它们，请参阅[删除应用凭据](/home-assistant/integrations/application_credentials/#deleting-application-credentials)。

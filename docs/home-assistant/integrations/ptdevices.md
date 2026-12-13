---
title: PTDevices
ha_release: 2026.6
ha_domain: ptdevices
ha_integration_type: hub
ha_category:
  - Water
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@ParemTech-Inc'
  - '@frogman85978'
ha_platforms:
  - binary_sensor
  - sensor
description: 将您的 PTLevel 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# PTDevices

**PTDevices** 集成 允许您将 [PTLevel](https://paremtech.com/wireless-ptlevel/) 集成到 Home Assistant 中。
使用场景包括：

- 在水位过低或用水量过大时发送通知。
- 设置自动化（automation），在水位过低时关闭水泵。
- 设置自动化，在送水完成后运行电器。

## 支持的设备

- PTLevel Long Range Wireless
- PTLevel Long Range Wireless - Septic
- PTLevel Long Range Wireless - Deep Well
- PTLevel Wired Wifi
- PTLevel Wired Wifi - Septic
- PTLevel Wired Wifi - Temperature Probe

## 前提条件

如果您尚未创建，您需要为您的 PTDevices 账户创建一个令牌（token）。如果您已经生成过 Token API 令牌，则无需再次生成。

1. 登录包含您想要集成的设备的 PTDevices 账户。
2. 从左侧菜单进入 **My Account** 页面，或访问 [https://www.ptdevices.com/profile](https://www.ptdevices.com/profile)。
3. 从顶部菜单进入 **Settings** 页面。
4. 在该页面底部，选择 **Regenerate API Token** 按钮。
5. 将生成的 API 令牌复制到安全的位置。在 Home Assistant 中设置 PTDevices 集成时将使用此 API 令牌。

## 配置

要将 PTDevices hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ptdevices)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ptdevices) 按钮。

- 搜索 **PTDevices** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 示例

### 水量不足时发送推送通知

```yaml
alias: "PTDevice - Low Level Notification"
description: "Notify when the level drops below a set level"
mode: single
triggers:
  - trigger: numeric_state
    entity_id:
      - sensor.TARGET_PTDEVICE_level_percent
    below: 15
conditions: []
actions:
  - action: notify.TARGET_MOBILE_DEVICE
    data:
      message: "Your PTDevice has dropped below 15%, its time to order water."
      title: "Your PTDevice is below 15%"
```

将 TARGET_PTDEVICE 和 TARGET_MOBILE_DEVICE 替换为您实际的设备。

## 支持的功能

PTDevices 集成提供以下实体（entity）。

:::note
某些传感器[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)，因为它们提供的信息仅对特定使用场景有用。您可以在 [![Open **Settings** > **Devices & services** > **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/)> 您想要启用的传感器实体 > **Advanced settings** > **Enabled** 中手动启用它们。
:::

### 二进制传感器

- **Battery status**（电池状态）：
  - **Description**（描述）：指示机载电池电量是否过低。
  - **Available for models**（可用型号）：所有电池供电型号

- **External power**（外部电源）：
  - **Description**（描述）：指示是否存在外部电源。
  - **Available for models**（可用型号）：所有外部供电型号

### 传感器

- **Level depth**（液位深度）：
  - **Description**（描述）：剩余液体的深度。
  - **Available for models**（可用型号）：全部
  - **Unit**（单位）：米
- **Level percent**（液位百分比）：
  - **Description**（描述）：剩余液位的百分比。
  - **Available for models**（可用型号）：全部
  - **Unit**（单位）：%
- **Level volume**（液位体积）：
  - **Description**（描述）：剩余液体的体积。
  - **Available for models**（可用型号）：全部
  - **Unit**（单位）：升
- **Probe temperature**（探头温度）：
  - **Description**（描述）：外部温度探头测得的当前温度。
  - **Available for models**（可用型号）：PTLevel Wired Wifi With Temperature Probe
  - **Unit**（单位）：°C
- **Status**（状态）：
  - **Description**（描述）：设备的当前状态。例如，**Working**（工作中）或 **Not connected**（未连接）。
  - **Available for models**（可用型号）：全部
- **Battery voltage**（电池电压）：
  - **Description**（描述）：机载电池的当前电压读数。
  - **Available for models**（可用型号）：所有电池供电型号
  - **Remarks**（备注）：默认禁用。
  - **Unit**（单位）：伏特
- **Wi-Fi signal strength**（Wi-Fi 信号强度）：
  - **Description**（描述）：接收器/WiFi 设备处的 WiFi 信号强度。
  - **Available for models**（可用型号）：全部
  - **Remarks**（备注）：默认禁用。
  - **Unit**（单位）：dBm
- **LoRa signal strength**（LoRa 信号强度）：
  - **Description**（描述）：接收器与发射器之间的信号强度。
  - **Available for models**（可用型号）：仅限 PTLevel Long Range Wireless
  - **Remarks**（备注）：默认禁用。
  - **Unit**（单位）：dBm

## 数据更新

该集成默认每 60 秒从 PTDevices 轮询 一次数据。

## 已知限制

- 此集成不允许您更改设备的设置。您必须前往 [PTDevices.com](https://ptdevices.com) 更改设备设置。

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

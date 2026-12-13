---
title: SensorPush Cloud
ha_release: 2025.3
ha_domain: sensorpush_cloud
ha_integration_type: hub
ha_category:
  - Temperature & humidity
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@sstallion'
ha_platforms:
  - sensor
description: 如何将 SensorPush Cloud 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# SensorPush Cloud

将 [SensorPush Cloud](https://www.sensorpush.com/) 设备集成到 Home Assistant。

## 先决条件

使用 Cloud API 需要 [G1 WiFi Gateway](https://www.sensorpush.com/products/p/g1-gateway)。要激活 API 访问权限，请登录 [Gateway Cloud Dashboard](https://dashboard.sensorpush.com/) 并同意服务条款。

在您使用 iOS 或 Android 上的 SensorPush 应用激活设备之前，传感器实体（温度、湿度、气压）将无法在 Home Assistant 中使用。

## 支持的设备

- [HT1 Temperature and Humidity Smart Sensor](https://www.sensorpush.com/products/p/ht1)
- [HT.w Water-Resistant Temperature / Humidity Smart Sensor](https://www.sensorpush.com/products/p/ht-w)
- [HTP.xw Extreme Accuracy Water-Resistant Temperature / Humidity / Barometric Pressure Smart Sensor](https://www.sensorpush.com/products/p/htp-xw)

## 配置

要将 SensorPush Cloud hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sensorpush_cloud)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sensorpush_cloud) 按钮。

- 搜索 **SensorPush Cloud** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Email`**：您用于登录 Gateway Cloud Dashboard 的电子邮件地址。
- **`Password`**：您用于登录 Gateway Cloud Dashboard 的密码。

## 传感器

对于每个设备，将创建以下*传感器*：

| 传感器                 | 描述                                                   |
| :--------------------- | :------------------------------------------------------------ |
| `altitude`             | 测量海拔。([默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity))                  |
| `atmospheric_pressure` | 测量气压。（默认禁用）       |
| `battery_voltage`      | 测量电池电压。（默认禁用）           |
| `dewpoint`             | 测量露点。（默认禁用）                 |
| `humidity`             | 测量相对湿度。                               |
| `signal_strength`      | 测量蓝牙信号强度。（默认禁用） |
| `temperature`          | 测量温度。                                     |
| `vapor_pressure`       | 测量蒸气压亏缺。（默认禁用）    |

## 数据更新

该集成每 60 秒轮询一次 SensorPush 云。 [SensorPush Gateway Cloud API](https://www.sensorpush.com/gateway-cloud-api) 允许每分钟最多请求一次。如果您自定义轮询，请使用至少 60 秒的间隔。

## 已知限制

- `atmospheric_pressure` 在 HT1 和 HT.w 系列设备上不可用。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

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

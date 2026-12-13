---
title: Tesla Wall Connector
ha_release: 2021.12
ha_domain: tesla_wall_connector
ha_integration_type: device
ha_category:
  - EV charging
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@einarhauks'
  - '@sarabveer'
ha_platforms:
  - binary_sensor
  - diagnostics
  - sensor
description: 有关如何将 Tesla Wall Connector（第三代）集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Tesla Wall Connector

**Tesla Wall Connector** 集成 集成允许您将带有 Wi-Fi 的第三代 [Tesla Wall Connector](https://www.tesla.com/support/charging/wall-connector) 集成到 Home Assistant 中。

## 配置

要将 Tesla Wall Connector device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tesla_wall_connector)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tesla_wall_connector) 按钮。

- 搜索 **Tesla Wall Connector** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：您的 Tesla Wall Connector 的主机名或 IP 地址。
- **`Single-phase / Split-phase electrical service`**：如果您的 Wall Connector 由单相或分相供电，请启用此选项。这会影响 **Total power** 传感器的计算。三相供电时请保持禁用。默认为禁用。

## 配置选项

设置完成后，您可以更改供电类型。前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，选择 **Tesla Wall Connector** 集成，然后选择 **Configure**。

- **`Single-phase / Split-phase electrical service`**：如果您的 Wall Connector 由单相或分相供电，请启用此选项。这会影响 **Total power** 传感器的计算。三相供电时请保持禁用。默认为禁用。

## 支持的功能

Tesla Wall Connector 集成提供传感器和二进制传感器，您可以在仪表盘上显示它们、在自动化中使用它们，以及将它们添加到[能源仪表盘](/home-assistant/docs/energy/)。

### 传感器

- **Lifetime energy**：Wall Connector 累计使用的能量。
- **Session energy**：当前充电会话中使用的能量。
- **Status**：Wall Connector 的当前状态。可能的状态有 **Booting**、**Vehicle not connected**、**Vehicle connected**、**Ready to charge**、**Negotiating connection**、**Error**、**Charging finished**、**Waiting for car**、**Charging (reduced)** 和 **Charging**。
- **Grid frequency**：输入交流电的电网频率。
- **Grid voltage**：输入交流电的电网电压。
- **Handle temperature**：Wall Connector 手柄的温度。
- **MCU temperature**：Wall Connector 主计算单元的温度。
- **PCB temperature**：Wall Connector 电源控制板的温度。
- **Phase A current**、**Phase B current** 和 **Phase C current**：每相输入交流电的电流。
- **Phase A voltage**、**Phase B voltage** 和 **Phase C voltage**：每相输入交流电的电压。
- **Total power**：Wall Connector 报告的总功率。如果 Wall Connector 使用单相或分相供电，请启用 **Single-phase / Split-phase electrical service**，以便 Home Assistant 正确计算此传感器。
- **Vehicle current**：正在输送给已连接车辆的电流。
- **Wi-Fi RSSI**：Wall Connector 报告的 Wi-Fi 信号强度。
- **Status code**：Wall Connector 生成的错误代码。此诊断传感器[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

### 二进制传感器

- **Contactor closed**：Wall Connector 当前是否正在充电。
- **Vehicle connected**：是否有车辆已连接。

### 设备信息

设备页面显示 Wall Connector 的型号、型号 ID、序列号和固件版本。

## 数据更新

Tesla Wall Connector 集成每 30 秒轮询一次设备。

## 能源仪表盘

可以使用 **Lifetime energy** 传感器将能源使用情况添加到内置的[能源仪表盘](/home-assistant/docs/energy/)。

要将 Tesla Wall Connector 添加到您的能源仪表盘：

1. 前往 [![Open **Settings** > **Dashboards** > **Energy** in your Home Assistant instance.](https://my.home-assistant.io/badges/energy.svg)](https://my.home-assistant.io/redirect/energy/)。
2. 在 **Electricity grid** 部分，选择 **Add consumption**。
3. 选择 Tesla Wall Connector 的 **Lifetime energy** 传感器。
4. 选择 **Save**。

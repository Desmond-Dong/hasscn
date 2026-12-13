---
title: Solarman
ha_release: 2026.4
ha_domain: solarman
ha_integration_type: device
ha_category:
  - Meters & monitoring
  - Plugs & switches
ha_iot_class: Local Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@solarmanpv'
ha_platforms:
  - sensor
description: 将您的 Solarman 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Solarman

Solarman 集成 支持 Home Assistant 与您的 [Solarman](https://www.solarmanpv.com/) 设备之间进行直接的本地通信。该方案通过安全的本地通信，提供对能源生产与消耗的实时监测，并支持设备控制。

## 使用场景

- 实时监测能源使用情况。
- 远程控制设备。
- 为您的电器自动化定时计划。

## 支持的设备

目前，该集成支持以下设备：

- SP-2W-EU：用于能源监测（功耗、电压、电流）和远程插座控制的智能插头。
- P1-2W：用于监测 P1 电表运行状态和用电数据的 P1 电表读取器。
- MR1-D5-W/MR1-D5-WR：适用于住宅及小型商业和工业场景的双向电能计量智能电表。

## 前提条件

1. 将您的 Solarman 设备和 Home Assistant 连接到同一本地网络。
2. 确保 Solarman 设备已通电并获取了网络 IP 地址。您可以从应用程序或路由器中获取该 IP 地址。
3. 通过应用程序启用设备的 API。

## 配置

要将 Solarman device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=solarman)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=solarman) 按钮。

- 搜索 **Solarman** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：您设备的 IP 地址。您可以在路由器或应用程序中找到它。

## 支持的功能

Solarman 集成主要提供关于设备所测量数据的传感器。

### SP-2W-EU

SP-2W-EU 提供以下传感器：

- 功率（W）
- 电压（V）
- 电流（A）
- 正向有功电能（kWh）
- 反向有功电能（kWh）

### P1-2W

P1-2W 提供以下传感器：

- SN：P1 电表的序列号
- 设备版本：P1 电表的版本
- 总实际电能 - 低费率（kWh）
- 总实际电能 - 普通费率（kWh）
- 总实际回馈电能 - 低费率（kWh）
- 总实际回馈电能 - 普通费率（kWh）
- AC A 相电流（A）
- AC B 相电流（A）
- AC C 相电流（A）
- AC A 相电压（V）
- AC B 相电压（V）
- AC C 相电压（V）
- 总实际功率（kW）
- 总实际回馈功率（kW）
- A 相有功功率（kW）
- B 相有功功率（kW）
- C 相有功功率（kW）
- A 相有功回馈功率（kW）
- B 相有功回馈功率（kW）
- C 相有功回馈功率（kW）
- 总燃气消耗量（m³）

### MR1-D5-W/MR1-D5-WR

MR1-D5-W/MR1-D5-WR 提供以下传感器：

- SN：电表的序列号
- 电压（V）
- 电流（A）
- 有功功率（W）
- 视在功率（W）
- 无功功率（W）
- 功率因数：有功功率与视在功率之比
- 频率（Hz）
- 总实际电能（kWh）
- 总实际回馈电能（kWh）

## Solarman 自动化示例

### 自动化：电压超过阈值时通知

当 Solarman 电压传感器的读数在 5 分钟内持续高于您选择的阈值时，此蓝图会创建一条持久通知。导入蓝图后，请选择一个单位为 V 的电压传感器并设置您的阈值。

## 数据更新

**Solarman 集成**每 30 秒轮询一次设备数据。

## 已知限制

该集成不提供配置设备的功能，此项操作可以通过制造商的应用程序完成。

## 故障排除

### 无法添加设备或获取数据

1. 确保设备已通电且运行正常。
2. 确认设备和 Home Assistant 都连接到同一本地网络。
3. 确保设备的 IP 地址正确且未发生变化。
4. 在应用程序中检查设备设置，确保 API 已启用。

查看 Home Assistant 日志以获取更多信息。

## 移除集成

此集成遵循标准的集成移除流程。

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

---
title: Zonneplan
ha_release: 2026.10
ha_domain: zonneplan
ha_integration_type: hub
ha_category:
  - Energy prices
  - Solar & batteries
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@erwindouna'
ha_platforms:
  - binary_sensor
  - diagnostics
  - number
  - select
  - sensor
description: 在 Home Assistant 中获取 Zonneplan 的电价和燃气价格。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Zonneplan

**Zonneplan** 集成 集成可让您从 [Zonneplan](https://www.zonneplan.nl/) 获取电价和燃气价格信息。Zonneplan 是一家荷兰的动态能源合同和能源服务提供商，产品包括家用电池和电动汽车充电桩。
该集成目前提供电价和燃气价格实体、您当月的用电和用气量及费用、Zonneplan 家用电池的状态、控制模式和设置，以及您的电动汽车充电桩的状态。它还提供一个动作，可返回所有已知的电价，例如用于规划电动汽车的充电时间。

## 前提条件

要使用此集成，您需要一个有效的 Zonneplan 账户。

## 配置

要将 Zonneplan hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=zonneplan)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=zonneplan) 按钮。

- 搜索 **Zonneplan** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

在设置过程中，系统会要求您输入与 Zonneplan 账户关联的电子邮箱地址。随后 Zonneplan 会向该邮箱发送一次性密码，您需要输入该密码以完成设置。

## 数据更新

Zonneplan 集成会定期从 Zonneplan 云端 API 获取数据：价格和用量每 15 分钟更新一次，每台家用电池的状态和控制模式每 5 分钟更新一次（电池设置随控制模式一同刷新），每台电动汽车充电桩的状态每分钟更新一次。价格传感器还会在每刻钟开始时更新，使用上次更新获取的价格。

## 支持的功能

### 传感器

该集成提供以下传感器：

- **当前电价**：当前小时的电价。
- **当前刻钟电价**：当前刻钟的电价。
- **下一小时电价**：下一小时的电价。
- **当前电价费率组**：Zonneplan 对当前小时价格的分类：低、正常或高。
- **当前可持续性评分**：Zonneplan 对当前小时所供电力的可持续程度的评分，范围为 0 到 100%。
- **今日最低电价**：今天的最低电价。
- **今日最高电价**：今天的最高电价。
- **明日最低电价**：明天的最低电价，发布后可用（通常在欧洲中部时间 13:00 左右发布）。
- **明日最高电价**：明天的最高电价，发布后可用（通常在欧洲中部时间 13:00 左右发布）。
- **明日电价状态**：指示明天的电价是已经 `available`（可用），还是仍在 `incoming`（接收中）。
- **燃气每日价格**：今天的燃气价格。
- **本月用电量**：本月至今您从电网使用的电量，单位为 kWh。
- **本月回馈电量**：本月至今您回馈到电网的电量，单位为 kWh。
- **本月用气量**：本月至今您使用的燃气量，单位为 m³。
- **本月电费**：本月至今的电力输送费用，含税。
- **本月燃气费**：本月至今的燃气输送费用，含税。

**今日最低电价开始时间**和**今日最低电价结束时间**传感器标记了围绕今日最低价格的连续小时区间。对应的 **tomorrow**（明天）传感器在明天的价格发布后执行相同的功能。这使您可以构建针对整个低价小时区间而非单个小时的自动化。

#### 家用电池

如果您的账户拥有 Zonneplan 家用电池，该集成会为每台电池添加一个设备，并带有以下传感器：

- **电池**：充电状态（State of Charge），单位为 %。
- **功率**：电池输出的功率，单位为 W。放电时为正值，充电时为负值。
- **电池状态**：电池正在执行的操作：`Charging`（充电中）、`Discharging`（放电中）、`Operative`（运行中）、`Standby`（待机）、`Sleeping`（休眠）、`Starting`（启动中）、`Throttled`（受限）、`Shutting down`（关机中）、`Off`（关闭）、`Updating`（更新中）、`Cooling`（冷却中）、`Preheating`（预热中）、`Backup power active`（备用电源激活）、`Fault`（故障）、`Permanent fault`（永久故障）或 `Unknown state`（未知状态）。
- **逆变器状态**：电池逆变器正在执行的操作，其状态与**电池状态**相同。
- **总收益**：电池自安装以来的总收益。
- **今日收益**：电池今日至今的收益。可能为负值。
- **今日充电量**：今日至今充入电池的能量，单位为 kWh。
- **今日放电量**：今日至今从电池放出的能量，单位为 kWh。
- **充电循环次数**：完整充电循环的次数。
- **备用电源容量**（诊断）：可为备用电源预留的最大能量，单位为 Wh。

### 二进制传感器

- **电价低**：当当前小时处于今日最便宜小时区间内时开启，该区间与最低价格开始和结束时间传感器所标记的区间相同。其他所有小时均为关闭。状态在每小时开始时更新。

#### 家用电池

每台家用电池设备还具有以下二进制传感器：

- **家庭优化激活**：当家庭优化正在主动控制电池时开启。
- **电网拥堵**：当电网拥堵正在限制电池时开启。
- **负载均衡过载**：当动态负载均衡正在限制电池以防止电网连接过载时开启。
- **备用电源激活**：当电池为您的家庭提供备用电源时开启。

#### 电动汽车充电桩

如果您的账户拥有 Zonneplan 电动汽车充电桩，该集成会为每台充电桩添加一个设备，并带有以下二进制传感器：

- **连接状态**：当充电桩已连接到 Zonneplan 时开启。
- **过载保护**：当充电桩限制充电以防止电网连接过载时开启。
- **自动充电已暂停**：在您手动停止充电会话后、自动充电保持暂停期间开启。

### 选择器

#### 家用电池

每台家用电池设备都有一个**控制模式**选择器，用于设置 Zonneplan 控制电池的方式：

- **自用**：电池存储您自己的太阳能电力并在家中使用。
- **家庭优化**：Zonneplan 根据您的用电情况和能源价格为电池充电和放电。
- **动态充电**：Zonneplan 在能源市场上使用电池进行交易。
- **日前套利**：电池根据日前市场价格进行充电和放电。

该选择器提供适用于您电池的可用模式，并始终包含当前模式，即使该模式被标记为不可用。日前套利需要先在 Zonneplan 应用中设置一次；在此之前，选择它会显示错误。

### 数字

#### 家用电池

根据电池支持的功能，每台家用电池设备具有以下数字实体：

- **最大充电功率**：家庭优化为电池充电的最大功率，单位为 W。
- **最大放电功率**：家庭优化从电池放电的最大功率，单位为 W。
- **最小价差**：日前套利对电池进行充电或放电前所需的日前价格最小差值，范围为 0.04 至 0.20 EUR/kWh。
- **备用电源储备**（默认禁用）：电池为备用电源保留的能量，单位为 Wh，上限为**备用电源容量**。仅适用于支持备用电源的电池。

在 Zonneplan 中更改设置也会开启其对应的控制模式。为防止电池意外切换模式，功率限制只能在控制模式为**家庭优化**时更改，而价差只能在控制模式为**日前套利**时更改。在其他任何模式下更改它们都会显示错误。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 已知限制

### 不支持的设备和功能

该集成尚未提供 Zonneplan 太阳能电池板的实体。电动汽车充电桩尚无法控制，仅提供上文列出的充电桩实体。对于家用电池，目前仅能更改控制模式和上文列出的数字实体；其他电池设置尚不可用。

### 用量数据延迟

Zonneplan 会在事后一天或更久才从您的电网运营商处收到用量数据，因此月度用量和费用传感器会有所滞后，某一天的数值在之后仍可能发生变化。在当月有数据之前，它们会保持未知状态。由于这种延迟，这些传感器不适用于能源仪表盘。

## 移除集成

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

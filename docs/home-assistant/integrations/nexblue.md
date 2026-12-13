---
title: NexBlue
ha_release: 2026.9
ha_domain: nexblue
ha_integration_type: hub
ha_category:
  - EV charging
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@nexblue-maintainer'
ha_platforms:
  - binary_sensor
  - number
  - sensor
  - switch
description: 将 NexBlue EV 充电桩和智能电表与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# NexBlue

**NexBlue** 集成 通过 NexBlue 云服务将 NexBlue EV 充电桩和智能电表连接到 Home Assistant。它提供充电桩状态、充电测量数据、能耗以及诊断信息。

## 支持的设备

该集成支持与您的 NexBlue 账户关联的 NexBlue EV 充电桩和 NexBlue Zen 智能电表。

## 前提条件

要使用 NexBlue 集成，您需要：

- 一个 NexBlue 账户。
- 至少一台与您的 NexBlue 账户关联的受支持的 NexBlue 充电桩或智能电表。
- 如果您使用充电桩，则需要一台在线的充电桩以接收当前的充电桩数据。

## 配置

要将 NexBlue hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nexblue)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nexblue) 按钮。

- 搜索 **NexBlue** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

### 配置参数

- **`Username`**：用于登录您的 NexBlue 账户的电子邮件地址或用户名。
- **`Password`**：您的 NexBlue 账户的密码。

## 本地 Modbus TCP

兼容的 NexBlue 充电桩也可以使用 Home Assistant 内置的 [Modbus](/home-assistant/integrations/modbus/) 集成进行本地配置。这是一个独立的 YAML 配置，不会为 NexBlue 云集成添加本地控制或发现功能。

有关支持的型号、固件要求、设置说明和配置示例，请参阅 [NexBlue Modbus TCP YAML 示例](https://github.com/NexBlue-AB/home-assistant-nexblue/tree/main/examples/modbus)。

对于多台充电桩，请为每台充电桩使用保留的 IP 地址，而不是依赖自动分配的 mDNS 主机名后缀。

## 支持的功能

NexBlue 集成为您账户中的每台充电桩提供传感器、二进制传感器、充电开关和电流限制控制。它还为受支持的智能电表提供家庭用电量传感器。

### 传感器

该集成提供以下充电桩信息：

- **充电状态**：当前的充电桩状态，例如准备充电、正在充电、充电完成或等待可用电力。
- **充电功率**：当前以千瓦（kW）为单位的充电功率。
- **会话电量**：当前充电会话期间使用的电量，以千瓦时（kWh）为单位。
- **累计电量**：充电桩输送的总电量，以千瓦时（kWh）为单位。此传感器可用于 [Home Assistant 能源仪表盘](https://www.home-assistant.io/home-energy-management/)。
- **电流和电压**：充电桩上报时 L1、L2 和 L3 的测量值。
- **最大充电电流**：已配置的最大充电电流。
- **电缆额定值**和**熔断器**：充电桩上报的电气限制。
- **充电桩诊断**：电缆锁模式、访问级别、充电阶段、网络状态和 LED 亮度。

对于每台受支持的智能电表，该集成提供以千瓦时（kWh）为单位的今日、本月和今年家庭用电量传感器。这些值是来自 NexBlue 的周期总量，而不是持续递增的电量读数。

### 二进制传感器

该集成提供以下二进制传感器：

- **电缆锁状态**：充电电缆是否被充电桩锁定。
- **已启用充电**：充电桩上是否已启用充电。

### 开关

该集成为每台充电桩提供一个充电开关：

- 打开开关以开始充电。
- 关闭开关以停止充电。

如果充电桩处于离线状态或拒绝命令，Home Assistant 会报告命令失败。

### 数字

**电流限制**控件可在受支持的充电桩上调整 6 至 32 A 之间的动态充电电流限制。它只能在活动充电会话期间更改，并且不会更改已配置的最大充电电流。

动态限制在充电会话结束后仍然保留，并在充电桩重启时被清除。如果充电桩未上报动态电流限制，则该控件不可用。

## NexBlue 与自动化

在此初始版本中，NexBlue 不提供集成特定的触发器、条件或动作。您仍然可以将其传感器实体与标准的 Home Assistant 自动化一起使用，例如在充电完成时发送通知。

## 数据更新

NexBlue 集成使用云轮询。充电桩数据每分钟更新一次，智能电表用电量数据每五分钟更新一次。

## 已知限制

- 该集成需要 Home Assistant 与 NexBlue 云服务之间的互联网连接。
- 家庭用电量统计目前适用于 NexBlue Zen 智能电表，但不适用于 Zen CT 设备。
- 离线的充电桩仍然可见，但其实体将变为不可用，直到充电桩可以再次被访问。

## 故障排除

### 未显示任何充电桩

请确保充电桩在 NexBlue 应用中可见，并且已分配给用于配置该集成的同一 NexBlue 账户。

### 充电桩实体不可用

请检查充电桩在 NexBlue 应用中是否在线。如果在线，请验证 Home Assistant 是否可以访问互联网，并尝试重新加载 NexBlue 集成。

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

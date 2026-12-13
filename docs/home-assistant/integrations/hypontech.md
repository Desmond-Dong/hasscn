---
title: Hypontech Cloud
ha_release: 2026.3
ha_domain: hypontech
ha_integration_type: hub
ha_category:
  - Solar & batteries
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@jcisio'
ha_platforms:
  - binary_sensor
  - sensor
description: 有关如何在 Home Assistant 中集成 Hypontech Cloud 太阳能逆变器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Hypontech Cloud

**Hypontech Cloud** 集成 允许您通过 [Hypontech Cloud](https://www.hypon.cloud) 平台监控您的 Hypontech 太阳能逆变器系统，并将数据集成到您的 Home Assistant 安装中。

## 支持的设备

此集成支持连接到 Hypontech Cloud 平台的所有逆变器和微型逆变器，包括 Hypontech 的设备以及 Nexen 等第三方制造商的设备。

## 前提条件

要使用此集成，您需要：

- 一个可以访问您的太阳能逆变器系统的 Hypontech Cloud 账户
- 您的 Hypontech Cloud 用户名和密码

## 配置

要将 Hypontech Cloud hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=hypontech)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=hypontech) 按钮。

- 搜索 **Hypontech Cloud** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

要设置此集成，您需要以下信息：

- **`Username`**：您的 Hypontech Cloud 账户用户名。
- **`Password`**：您的 Hypontech Cloud 账户密码。
- **`Manufacturer (dropdown)`**：制造商（OEM），默认为 Hypontech。

## 支持的功能

### 传感器

此集成为每个位置（例如，阳台、花园、家、办公室）提供一个 **Plant**（电站）设备，以及一个 **Overview**（汇总）设备。建议禁用 Overview 设备，因为电站可能会在多个账户之间共享，或被临时添加到您的个人资料中，这可能导致数据汇总不准确。

Plant 和 Overview 具有以下传感器：

- **Total power**（总功率）（W）：您的太阳能系统和电池的当前功率
- **Today energy**（今日发电量）（kWh）：今日产生的总电量
- **Lifetime energy**（累计发电量）（kWh）：自安装以来产生的总电量

Plant 还有其他传感器：

- **PV power**（光伏功率）（W）：太阳能系统的当前发电功率
- **Load power**（负载功率）（W）：您的家庭当前使用的功率（如果您的安装中有电流互感器）
- **Grid power**（电网功率）（W）：当前从电网获取的功率负载（可以为负值）（如果您的安装中有电流互感器）

如果电站配有电池，则还有其他传感器：

- **Battery power**（电池功率）（W）：当前放电功率，如果为负值，则表示电池正在充电
- **Battery state of charge**（电池充电状态）（百分比）：电池当前的充电状态

所有传感器每分钟更新一次。如果您的应用场景中没有电流互感器也没有电池，则 Total power = PV power = Load power，且 Grid power = 0。如果有电池，则：

- Total power = PV power + Battery power
- Load power = Total power + Grid power

### 二进制传感器

每个 Plant 设备都有以下诊断二进制传感器：

- **Status**（状态）：当 Hypontech Cloud 报告该电站在线时为开启，否则为关闭。

## 数据更新

此集成每 60 秒从 Hypontech Cloud 轮询一次数据。

## 动作

此集成不提供额外的动作。

## 移除集成

此集成可以按照以下步骤移除：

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

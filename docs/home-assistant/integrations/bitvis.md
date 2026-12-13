---
title: Bitvis Power Hub
ha_release: 2026.10
ha_domain: bitvis
ha_integration_type: device
ha_category:
  - Meters & monitoring
ha_iot_class: Local Push
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@MandusBorjesson'
  - '@real-tintin'
  - '@simontegelid'
ha_platforms:
  - sensor
description: 通过适用于 Home Assistant 的 Bitvis Power Hub 集成从智能电表读取实时用电数据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Bitvis Power Hub

**Bitvis Power Hub** 集成 集成可从 [Bitvis Power Hub](https://bitvis.se/) 设备读取实时用电数据。Power Hub 连接到智能电表上的 <abbr title="Home Area Network">HAN</abbr> 端口（欧洲智能电表上的标准端口），并通过本地网络使用 UDP 将测量数据推送到 Home Assistant。

由于数据由设备直接推送，因此无需云连接或轮询。

## 前提条件

在添加该集成之前，请确保：

- 您的 Bitvis Power Hub 已连接到本地网络。
- 您的路由器或防火墙允许 Power Hub 通过端口 58220 向 Home Assistant 发送 UDP 流量。

:::note
Bitvis Power Hub 和 Home Assistant 必须位于同一网络子网中，否则必须将您的路由器/防火墙配置为在两者之间转发 UDP 流量。
:::

## 配置

要将 Bitvis Power Hub device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=bitvis)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=bitvis) 按钮。

- 搜索 **Bitvis Power Hub** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：您的 Bitvis Power Hub 在本地网络中的主机名或 IP 地址。

## 传感器

根据您的智能电表的功能，提供以下传感器：

### 功率

- **正向有功功率**
  - **描述**：从电网消耗的总有功功率（kW）。

- **反向有功功率**
  - **描述**：输送到电网的总有功功率（kW）。

- **正向有功功率 L1/L2/L3**
  - **描述**：每相消耗的有功功率（kW）。

- **反向有功功率 L1/L2/L3**
  - **描述**：每相输送的有功功率（kW）。

- **正向无功功率**
  - **描述**：消耗的总无功功率（kvar）。

- **反向无功功率**
  - **描述**：输送的总无功功率（kvar）。

- **正向无功功率 L1/L2/L3**
  - **描述**：每相消耗的无功功率（kvar）。

- **反向无功功率 L1/L2/L3**
  - **描述**：每相输送的无功功率（kvar）。

### 电压和电流

- **电压 L1/L2/L3**
  - **描述**：相电压（V）。

- **电流 L1/L2/L3**
  - **描述**：相电流（A）。

### 电能

- **正向有功电能**
  - **描述**：从电网消耗的累计有功电能（kWh）。

- **反向有功电能**
  - **描述**：输送到电网的累计有功电能（kWh）。

- **正向无功电能**
  - **描述**：消耗的累计无功电能（kvarh）。

- **反向无功电能**
  - **描述**：输送的累计无功电能（kvarh）。

## 诊断传感器

还提供以下诊断传感器：

- **运行时间**
  - **描述**：设备上次启动的估计时间。时间戳。

- **Wi-Fi 信号强度**
  - **描述**：接收信号强度（dBm）。

- **成功解析的 HAN 消息**
  - **描述**：成功解析的 HAN 端口消息计数器。

- **HAN 缓冲区溢出**
  - **描述**：HAN 端口缓冲区溢出事件计数器。

## 已知限制

Power Hub 协议是未经身份验证的 UDP。本地网络上的任何主机都可以使用该设备的 MAC 地址发送数据报并注入读数。该集成将 UDP 监听器绑定在所有网络接口上。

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

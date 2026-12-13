---
title: HAVEN IAQ
ha_release: 2026.11
ha_domain: haven_iaq
ha_integration_type: device
ha_category:
  - Air quality
ha_iot_class: Local Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@krhtzoa'
ha_platforms:
  - sensor
description: 在 Home Assistant 中设置 HAVEN IAQ 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# HAVEN IAQ

**HAVEN IAQ** 集成 通过本地网络将受支持的 [HAVEN IAQ](https://haveniaq.com/) 空气质量监测仪连接到 Home Assistant。根据设备的不同，该集成（integration）提供室内空气质量和气流测量数据。

## 支持的设备

该集成支持以下 HAVEN IAQ 产品：

- Room Air Monitor（房间空气监测仪）
- Central Air Monitor（中央空气监测仪）

## 前提条件

- 将 HAVEN IAQ 设备和 Home Assistant 连接到同一本地网络。
- 安装支持 HAVEN 本地 API 的固件：
  - Room Air Monitor：固件 19 或更高版本。
  - Central Air Monitor：固件 2.4.2 或更高版本。
- 在 HAVEN 应用中，为每台设备启用 Home Assistant。这会启用设备默认关闭的本地 HTTP API。

Home Assistant 会自动发现兼容的设备。如果未发现设备，您可以通过输入其主机名或 IP 地址手动添加。

## 配置

要将 HAVEN IAQ device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=haven_iaq)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=haven_iaq) 按钮。

- 搜索 **HAVEN IAQ** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：HAVEN IAQ 设备的主机名或 IP 地址。

## 支持的功能

对于两种型号，颗粒物计数传感器默认[处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。如果您需要颗粒物计数测量数据，可以启用它们。

### Room Air Monitor

Room Air Monitor 提供以下测量数据：

- 温度
- 湿度
- 露点
- 二氧化碳
- 总挥发性有机化合物指数
- 氮氧化物指数
- PM1.0、PM2.5、PM4.0 和 PM10 质量浓度
- PM0.5、PM1.0、PM2.5、PM4.0 和 PM10 颗粒物计数

### Central Air Monitor

Central Air Monitor 提供以下测量数据：

- 温度
- 湿度
- 气压
- 二氧化碳
- 总挥发性有机化合物浓度
- PM2.5 和 PM10 质量浓度
- PM2.5 和 PM10 颗粒物计数
- 气流
- 气流持续时间

## 数据更新

该集成使用本地 轮询。Home Assistant 每分钟向设备请求一次更新数据。

## 已知限制

- 通信使用本地网络上未加密的 HTTP。请勿将设备的 HTTP 端口暴露到互联网上。

## 故障排除

### 未发现设备

1. 确认 Home Assistant 和 HAVEN IAQ 设备连接到同一本地网络。
2. 确认在 HAVEN 应用中已为该设备启用 Home Assistant。
3. 确认设备运行的是受支持的固件版本。
4. 手动添加该集成，并输入设备的主机名或 IP 地址。

### 实体（entity）不可用

1. 确认 HAVEN IAQ 设备已通电并连接到 Wi-Fi。
2. 确认在 HAVEN 应用中仍为该设备启用 Home Assistant。
3. 确认 Home Assistant 仍能通过其配置的主机名或 IP 地址访问该设备。
4. 如果手动输入的 IP 地址发生更改且设备未被自动重新发现，请使用新地址移除并重新添加该集成。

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

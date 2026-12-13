---
title: STIEBEL ELTRON
ha_release: 0.92
ha_domain: stiebel_eltron
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_integration_type: device
ha_category:
  - Heat pumps & air conditioning
  - Fans & ventilation
ha_iot_class: Local Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@fucm'
  - '@ThyMYthOS'
ha_platforms:
  - climate
  - diagnostics
description: 将 STIEBEL ELTRON 整体通风和热泵设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# STIEBEL ELTRON

**STIEBEL ELTRON** 集成 让您可以控制 [STIEBEL ELTRON](https://www.stiebel-eltron.com) 的整体通风或热泵设备。

它需要以下组件：

- 兼容的 STIEBEL ELTRON 设备（请参阅 [Software Documentation Modbus TCP/IP](https://www.stiebel-eltron.ch/content/dam/ste/ch/de/downloads/kundenservice/smart-home/Modbus/Modbus%20Bedienungsanleitung.pdf) 中的“兼容性概述”）
- [ISG web](https://www.stiebel-eltron.com/en/home/products-solutions/renewables/controller_energymanagement/internet_servicegateway/isg_web.html)，并启用 [Modbus 模块](https://www.stiebel-eltron.ch/de/home/service/smart-home/modbus.html)
- 连接到 ISG web 的 IP 网络连接

## 支持的设备

目前，以下设备已经过测试：

- LWZ 504e
- LWZ 404eco
- LWZ 304
- LWZ 304 Trend

## HVAC 模式

支持以下 HVAC 模式。STIEBEL ELTRON 模式的映射和配置如下：

- Auto（HVAC_MODE_AUTO）：自动模式
- Manual（HVAC_MODE_HEAT）：手动模式
- Off（HVAC_MODE_OFF）：生活热水模式（DHW 模式，供暖已关闭）

## 预设模式

支持以下预设模式。STIEBEL ELTRON 模式的映射和配置如下：

- 待机模式（PRESET_READY）
- 节能模式（PRESET_ECO）
- 日间模式（PRESET_COMFORT）
- 水加热模式（PRESET_WATER_HEATING）
- 自动模式（PRESET_AUTO）
- 手动模式（PRESET_MANUAL）
- 紧急模式（PRESET_EMERGENCY）

## 安装

## 配置

要将 STIEBEL ELTRON device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=stiebel_eltron)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=stiebel_eltron) 按钮。

- 搜索 **STIEBEL ELTRON** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**（`string`，必需）：ISG 的 IP 地址。您可以在路由器中找到它。
- **`Port`**（`integer`，可选，默认 `502`）：Modbus 的 TCP 端口。

## 数据更新

该集成每 30 秒轮询一次 ISG。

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

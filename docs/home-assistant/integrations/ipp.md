---
title: Internet Printing Protocol (IPP)
ha_release: 0.108
ha_domain: ipp
ha_integration_type: device
ha_category:
  - Printers
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@ctalkington'
  - '@brianegge'
ha_platforms:
  - diagnostics
  - sensor
description: 有关如何将支持互联网打印协议（IPP）的打印机集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Internet Printing Protocol (IPP)

**互联网打印协议（Internet Printing Protocol，IPP）**集成允许您从支持[互联网打印协议](https://www.pwg.org/ipp/everywhere.html)的网络打印机中读取当前数据。

它提供有关打印机状态、剩余墨水或碳粉量以及页数计数器的信息。

## 配置

要将 Internet Printing Protocol (IPP) device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ipp)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ipp) 按钮。

- 搜索 **Internet Printing Protocol (IPP)** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 支持的功能

### 传感器

除了打印机状态和墨水或碳粉量之外，该集成还提供以下诊断传感器。仅当您的打印机报告相应的 IPP 计数器时，Home Assistant 才会添加每个传感器。如果您的打印机不报告这些计数器，您将看不到这些传感器。

- **已完成页数**：打印的总页数。
- **已完成印次**：打印的总印次。一个印次是指一张纸的一面。
- **已完成介质纸张数**：使用的介质纸张总数。
- **已完成单色印次**：在报告按颜色分类计数器的打印机上，以单色打印的印次。
- **已完成彩色印次**：在报告按颜色分类计数器的打印机上，以彩色打印的印次。

## 数据更新

该集成每 60 秒轮询一次打印机，以更新打印机状态、剩余墨水或碳粉量以及页数计数器。

## 移除集成

此集成遵循标准的集成移除流程，无需执行任何额外步骤。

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

---
title: Dyson Infrared
ha_release: 2026.8
ha_domain: dyson_infrared
ha_integration_type: device
ha_category:
  - Fans & ventilation
ha_iot_class: Assumed State
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@elax46'
ha_platforms:
  - fan
description: 使用红外发射器控制 Dyson 风扇的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Dyson Infrared

**Dyson Infrared** 集成让您可以使用之前在 Home Assistant 中配置的任意红外发射器来控制 Dyson 设备。

由于该集成通过红外线通信，它以单向、即发即忘的方式工作：命令会发送到设备，但没有反馈通道来确认设备的当前状态。因此，该集成使用假定状态。

## 前提条件

此集成需要一个已在 Home Assistant 中设置完成、并提供 [红外](/home-assistant/integrations/infrared/) 实体 的红外遥控适配器（代理）。有关可以使用的遥控适配器，请参阅 [红外遥控适配器](/home-assistant/connectivity/infrared/#infrared-remote-adapters)。

例如，您可以使用一个 ESPHome 设备，将其红外 LED 对准您的 Dyson 设备。

## 配置

要将 Dyson Infrared device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=dyson_infrared)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=dyson_infrared) 按钮。

- 搜索 **Dyson Infrared** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Device type`**：要控制的 Dyson 设备类型。目前仅支持**风扇**。
- **`Infrared transmitter`**：用于发送命令的红外发射器实体。这必须是由硬件集成（如 ESPHome）提供的实体，且该集成已设置了红外发射器。

## 支持的设备

该集成支持可通过标准 Dyson 红外协议控制的风扇。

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

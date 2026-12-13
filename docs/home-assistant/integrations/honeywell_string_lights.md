---
title: Honeywell String Lights
ha_release: 2026.5
ha_domain: honeywell_string_lights
ha_integration_type: device
ha_category:
  - Lighting
ha_iot_class: Assumed State
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@balloob'
ha_platforms:
  - light
description: 有关如何将 Honeywell String Lights 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Honeywell String Lights

**Honeywell String Lights** 集成允许您从 Home Assistant 控制通过 Honeywell 射频（RF）遥控的灯串套装。

## 前提条件

此集成需要一个已在 Home Assistant 中完成设置、且提供 [射频](/home-assistant/integrations/radio_frequency/) 实体 的射频遥控适配器（代理）。关于可使用的遥控适配器，请参阅[射频遥控适配器](/home-assistant/connectivity/radio-frequency/#radio-frequency-remote-adapters)。

发射器必须支持 433.92&nbsp;MHz OOK 传输。例如，您可以使用带有 OOK 发射器的 ESPHome 设备。

## 配置

要将 Honeywell String Lights device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=honeywell_string_lights)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=honeywell_string_lights) 按钮。

- 搜索 **Honeywell String Lights** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Radio frequency transmitter`**：选择 Home Assistant 应用于控制灯光的射频发射器。仅显示支持 433.92&nbsp;MHz OOK 传输的发射器。

## 假定状态

由于射频传输是单向广播，Home Assistant 无法确认灯光是否真的被打开或关闭。因此该集成采用[假定状态](/home-assistant/integrations/light#assumed-state)模式：状态为 Home Assistant 最后设置的状态，并会在重启后恢复。

## 支持的设备

该集成已使用随附 433.92&nbsp;MHz OOK 遥控器出售的 Honeywell String Lights 进行过测试。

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

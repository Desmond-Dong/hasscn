---
title: iNELS
ha_release: 2025.11
ha_domain: inels
ha_integration_type: hub
ha_category:
  - Building automation
ha_iot_class: Local Push
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@epdevlab'
ha_platforms:
  - switch
description: 将 iNELS 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# iNELS

**iNELS** 集成允许您控制和监控连接到控制单元（[BUS](https://www.elkoep.com/wired) 或 [eLAN](https://www.elkoep.com/wireless)）的设备。

目前 Home Assistant 支持以下设备类型：

- 开关

## 前提条件

- MQTT 代理（broker）。
- 刷入 `mqtt_1.0` 或更高版本固件的 eLAN 设备。
- 刷入 `mqtt_1.0` 或更高版本固件的 BUS 设备。
- 有关如何配置控制单元的说明，请参阅 [Wiki 页面](https://wiki.inels.com/)。

## 配置

要将 iNELS hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=inels)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=inels) 按钮。

- 搜索 **iNELS** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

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

### 从 eLANRF 中移除设置

1. 启动 **IDM** 应用程序。
2. 从菜单中选择 **Configuration of the central unit**（中央单元配置）。
3. 选择 **MQTT settings**（MQTT 设置），然后在模式选项中选择 **Not Connect**（不连接），并点击 **Save to CU**（保存到 CU）。

### 从 CU3 中移除设置

1. 打开 eLANRF 的 **web** 界面。
2. 进入 **Settings**（设置），并在 **MQTT connection**（MQTT 连接）下禁用 MQTT。

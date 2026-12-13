---
title: MyNeomitis
ha_release: 2026.3
ha_domain: myneomitis
ha_integration_type: hub
ha_category:
  - Thermostats & heating
ha_iot_class: Cloud Push
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@Epyes'
ha_platforms:
  - climate
  - select
description: 通过云 API 将 MyNeomitis 设备（散热器、毛巾架、继电器、地暖）连接到 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# MyNeomitis

**MyNeomitis** 集成 将您的 [Axenco](https://www.axenco.com/) MyNeomitis 供暖和能源管理设备连接到 Home Assistant。通过此集成，您可以直接从 Home Assistant 控制您的设备，例如电散热器、毛巾架和地暖。

## 前提条件

- 通过 MYNEOMITIS 应用创建 MyNeomitis 账户。
- 使用该应用将您的设备添加到账户中。

## 支持的设备

- 带鼓风机的 Eftair 毛巾架
- Ebath 毛巾架
- Estyle 辐射板加热器
- Efluid 散热器
- Myneo Fluid 散热器
- Myneo stat 温控器
- Myneo Link 智能 Wi-Fi 开关

## 配置

要将 MyNeomitis hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=myneomitis)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=myneomitis) 按钮。

- 搜索 **MyNeomitis** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Email`**：与您的 MyNeomitis 账户关联的电子邮件地址。
- **`Password`**：您的 MyNeomitis 账户的密码。

## 使用场景

- 控制温度并更改运行模式。
- 允许您在 Home Assistant 界面中查看和编辑每周计划。
- 允许您监控兼容产品的能耗。

## 支持的功能

**MyNeomitis** 集成提供以下实体：

### Climate

- **Climate**（`climate`）
  - **描述**：控制支持的散热器、温控器和毛巾架的温度、预设模式和 HVAC 模式。
  - **功能**：设置目标温度、更改预设，以及在制热/制冷/关闭之间切换（在支持的情况下）。
  - **预设**：`Comfort`、`Comfort +`、`Eco`、`Eco -1`、`Eco -2`、`Frost protection`、`Boost`、`Setpoint`、`Standby`。
  - **适用于设备**：EV30、ECTRL、ESTAT、RSS-ECTRL、NTD、ETRV 型号

### Select

- **Pilot wire mode**（`pilote`）
  - **描述**：通过导线（pilot wire）控制供暖设备的运行模式。
  - **选项**：`Comfort`、`Comfort +`、`Eco`、`Eco -1`、`Eco -2`、`Frost protection`、`Boost`、`Setpoint`、`Standby`、`Auto`
  - **适用于设备**：不带继电器模式的 EWS 设备

- **Switch mode**（`relais`）
  - **描述**：控制智能开关/继电器设备的运行模式。
  - **选项**：`On`、`Off`、`Auto`
  - **适用于设备**：带继电器模式的 EWS 设备

- **Underfloor heating mode**（`ufh`）
  - **描述**：控制地暖以制热还是制冷模式运行。
  - **选项**：`Heating`、`Cooling`
  - **适用于设备**：UFH 设备

## 数据更新

**MyNeomitis** 集成从 Axenco 云 API 接收实时更新。设备状态变化会立即推送到 Home Assistant，无需 轮询。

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

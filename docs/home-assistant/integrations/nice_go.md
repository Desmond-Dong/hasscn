---
title: Nice G.O.
ha_release: 2024.9
ha_domain: nice_go
ha_integration_type: hub
ha_category:
  - Blinds & curtains
ha_iot_class: Cloud Push
ha_config_flow: true
ha_codeowners:
  - '@IceBotYT'
ha_platforms:
  - cover
  - diagnostics
  - event
  - light
  - switch
description: 控制 Nice G.O. 车库门 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Nice G.O.

**Nice G.O.** 集成 用于与 [Nice/Linear](https://linear-solutions.com/) 和 [Mighty Mule](https://mightymule.com/) 产品集成。
该集成用于这些公司生产的车库门和开门器。

Home Assistant 中的设备名称是根据您在 Nice G.O. 手机应用中定义的名称生成的。

## 前提条件

请确保您拥有一个可正常使用的 Nice G.O. 应用账户，并准备好您的电子邮件和密码。

## 配置

要将 Nice G.O. hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nice_go)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nice_go) 按钮。

- 搜索 **Nice G.O.** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 卷帘（Cover）

与您的 Nice G.O. 账户关联的车库门将显示为卷帘（cover）。

## 事件（Event）

每当栏杆受到阻碍时，栏杆受阻事件实体就会被触发。任何导致关闭失败的情况都可能触发此事件，包括关闭过程中光束被阻挡、关闭前光束被阻挡，以及有物体挡在中间。

## 灯（Light）

车库门上的灯将显示为灯（light）。

## 开关（Switch）

每个设备都会提供一个用于开启和关闭度假模式的开关。度假模式可防止通过物理控制点（如墙壁控制台、无线键盘、遥控器或 HomeLink）操作门。但仍可以通过 Home Assistant 进行控制。

## 移除集成

该集成遵循标准的集成移除流程，无需额外步骤。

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

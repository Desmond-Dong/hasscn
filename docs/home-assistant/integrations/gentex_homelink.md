---
title: HomeLink
ha_release: 2026.1
ha_domain: gentex_homelink
ha_integration_type: hub
ha_category:
  - Buttons & remotes
  - Cars & EVs
ha_iot_class: Cloud Push
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@Gentex-Corporation/Homelink'
  - '@rjones-gentex'
ha_platforms:
  - event
description: 有关如何将 HomeLink 设备与 Home Assistant 配合使用的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# HomeLink

**HomeLink** 集成 集成允许您将 [HomeLink](https://homelink.com) 设备集成到 Home Assistant 中。HomeLink 应用让 [HomeLink](https://homelink.com) 用户能够舒适地在车内触发各种基于云的家居自动化平台中的智能家居例程。当您到家时，只需按一下 HomeLink 按钮，即可调节恒温器、打开灯光、撤防安防系统、解锁房门，并开始播放您喜爱的音乐。

## 前提条件

HomeLink 仅兼容可通过 HomeLink 应用访问的 HomeLink 设备。要与 Home Assistant 集成，请先做好以下准备：

## 配置

要将 HomeLink hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=gentex_homelink)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=gentex_homelink) 按钮。

- 搜索 **HomeLink** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

在设置过程中，您将被重定向到 HomeLink 登录页面进行登录。在您授权 Home Assistant 后，您的 HomeLink 设备将自动添加。您可以在自动化中将它们的按钮用作设备触发器（device trigger）。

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

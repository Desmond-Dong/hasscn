---
title: Trane Local
ha_release: 2026.3
ha_domain: trane
related:
  - docs: /integrations/nexia/
  - title: Nexia（云端）
ha_integration_type: hub
ha_category:
  - Thermostats & heating
ha_iot_class: Local Push
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@bdraco'
ha_platforms:
  - climate
  - switch
description: 通过本地网络在本地控制 Trane 和 American Standard 温控器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Trane Local

**Trane Local** 集成 集成允许您通过本地网络，使用直接的 <abbr title="mutual TLS">mTLS</abbr> 连接在本地控制 [Trane](https://www.trane.com/) 和 [American Standard](https://www.americanstandardair.com/) 温控器。无需连接云端。

这是 [Nexia](/home-assistant/integrations/nexia/) 云端集成的本地对应版本。如果您的温控器支持本地控制，此集成可提供更快的响应速度，且不依赖互联网连接。

## 前提条件

在设置此集成之前，您必须：

1. 在您的网络中为温控器分配一个**静态 IP 地址**。
2. 将温控器置于_配对模式_：
   - 在温控器的界面中，前往 **Menu**（菜单）> **Settings**（设置）> **Network**（网络）> **Advanced Setup**（高级设置）> **Remote Connection**（远程连接）> **Pair**（配对）。

## 支持的设备

- Trane XL1050 智能温控器（固件 v5.9 或更高版本）
- American Standard Platinum 1050 智能温控器（固件 v5.9 或更高版本）

## 配置

要将 Trane Local hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=trane)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=trane) 按钮。

- 搜索 **Trane Local** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 支持的功能

### 气候

此集成为温控器上的每个区域创建一个气候实体。您可以控制 HVAC 模式、目标温度和风扇模式。

#### HVAC 模式

- **Off**（关闭）：该区域已关闭。
- **Heat**（制热）：该区域通过手动保持加热至目标温度。
- **Cool**（制冷）：该区域通过手动保持冷却至目标温度。
- **Heat/Cool**（制热/制冷）：该区域通过手动保持同时维持制热和制冷设定点。温控器会自动制热或制冷，以将温度保持在您设定的范围内。
- **Auto**（自动）：该区域遵循温控器上已编程的时间表。

**Heat/Cool** 与 **Auto** 的区别在于，**Heat/Cool** 使用具有双设定点的手动保持，而 **Auto** 遵循温控器内置的时间表。

#### 风扇模式

- **Auto**（自动）：仅在制热或制冷运行时风扇才运行。
- **On**（开启）：风扇持续运行。
- **Circulate**（循环）：风扇周期性运行以循环空气，即使制热或制冷未运行。

### 开关

此集成为每个区域提供一个 **Hold**（保持）开关。启用后，温控器将无限期地维持其当前设定点（永久保持）。禁用后，温控器将遵循其已编程的时间表。

## 数据更新

此集成与温控器保持持久的本地 TCP 连接。状态变化会从温控器实时推送到 Home Assistant，因此没有轮询间隔。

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

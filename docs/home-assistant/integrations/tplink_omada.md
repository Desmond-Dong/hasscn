---
title: TP-Link Omada
ha_release: 2023.3
ha_domain: tplink_omada
ha_integration_type: hub
ha_category:
  - Routers & network
ha_iot_class: Local Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@MarkGodwin'
ha_platforms:
  - binary_sensor
  - device_tracker
  - diagnostics
  - sensor
  - switch
  - update
description: 将 TP-Link Omada SDN 网络设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# TP-Link Omada

**TP-Link Omada** 集成 允许您控制 [TP-Link Omada SDN 设备](https://www.tp-link.com/omada-sdn/)，例如网络交换机、接入点和互联网网关。

该集成提供由控制器管理的 Omada 设备的基本配置和状态。所有连接到控制器的受支持设备都将被添加到 Home Assistant 中。

## 前提条件

- 您需要一个本地 TP-Link Omada SDN 基础设施
- 一个本地 Omada 控制器
  - 不支持 TP-Link Omada 云管理 SaaS 平台
- 建议为 Home Assistant 创建一个专用账户
  - 该用户需要具有查看和配置您要管理的站点的权限

:::note
必须使用本地账户登录。请勿为本地账户开启双因素认证，否则集成将无法登录。
:::

### 支持的控制器

TP-Link Omada 控制器：

- OC200
- OC220
- OC300
- 软件控制器

支持 5.1.0 及更高版本的控制器。

## 配置

要将 TP-Link Omada hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tplink_omada)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tplink_omada) 按钮。

- 搜索 **TP-Link Omada** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：输入 Omada 管理界面的 URL，例如 `https://192.168.1.10` 或 `https://omada.example.com`。如果您的控制器使用自定义端口，请在地址后加上端口，例如 `https://192.168.1.10:8043`。仅使用地址，不要包含页面路径，例如 `/login`。如果省略 `http://` 或 `https://`，Home Assistant 将使用 `https://`。您可以从 Omada Web 管理界面获取此地址。
- **`Verify SSL Certificates`**：如果您使用 HTTPS URL 且尚未为 Omada 控制器安装匹配的设备证书，请取消勾选此框。
- **`Username`**：输入供 Home Assistant 连接的 Omada 控制器用户的用户名。请确保该用户具有管理 Omada 网络的足够权限。
- **`Password`**：输入该用户的密码。
- **`Site`**：如果您的控制器管理多个站点，您需要从下拉菜单中选择要管理的站点。

### 多站点

该集成管理一个 Omada 站点中的所有设备。如果您的控制器管理多个站点，您可以根据需要为每个站点设置一个集成实例。

## 支持的 Omada 设备

所有被采用的 Omada 设备都会提供：

- 设备状态传感器
- CPU 和内存百分比传感器
- 固件更新

### 网络交换机

- 支持按端口启用/禁用以太网供电（Power over Ethernet）

### 互联网网关

- WAN/LAN 端口连接传感器
- WAN 端口在线检测传感器
- WAN 端口连接/断开开关
- LAN 端口 PoE 活动传感器
- VPN 策略开关

### VPN 策略开关

如果您的站点有 Omada 网关，则在控制器上配置的每个 VPN 策略都会作为开关 实体 添加到网关设备上。这包括 VPN 服务器、VPN 客户端和站点到站点策略。打开或关闭开关会在控制器上启用或禁用该 VPN 策略。

VPN 策略每 5 分钟轮询一次。在控制器上添加的新策略会被自动获取，已删除策略的开关将变为不可用。

## 设备追踪器

该集成可以追踪连接到由 TP-Link Omada 控制器管理的接入点的 Wi-Fi 设备。所有已知的 Wi-Fi 客户端最初都会以禁用状态创建。然后您需要启用要追踪的实体。

### 数据更新

TP-Link Omada 集成默认每 5 分钟从 Omada 控制器获取一次数据。如果您想提高客户端更新的轮询频率，请按照[这些说明](/home-assistant/common-tasks/general/#defining-a-custom-polling-interval)操作。您只需要请求刷新其中一个被追踪的设备，所有被追踪的设备都会同时刷新。

注意：即使有更频繁的轮询更新，TP-Link Omada 控制器也需要几分钟才能检测到客户端从 Wi-Fi 网络断开。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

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

如果您在 Omada 控制器上为该集成创建了用户账户，可以将其删除。

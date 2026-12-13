---
title: Fluss+
ha_release: 2026.1
ha_domain: fluss
ha_category:
  - Blinds & curtains
  - Locks & access
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@fluss'
  - '@Marcello17'
ha_platforms:
  - button
  - cover
description: 如何在 Home Assistant 中集成 Fluss+ 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Fluss+

**Fluss+** 集成 允许您通过 Home Assistant 控制 [Fluss+](https://fluss.io/) 设备。Fluss 将您的手机变成一把远程钥匙，可以打开您的车库、大门、房门，甚至办公室的停车场——让您完全掌控。Home Assistant 集成允许您通过 Wi-Fi 触发 Fluss+ 设备，以打开或关闭已连接的电机设备。

## 先决条件

- 一个已[物理连接到您的电器](https://support.fluss.io/portal/en/kb/articles/fluss-installation-guide)的 Fluss+ 设备，例如车库门开门器。
- 一个已[认领](https://support.fluss.io/portal/en/kb/articles/claiming-a-fluss)并[连接到 Wi-Fi](https://support.fluss.io/portal/en/kb/articles/how-to-connect-the-fluss-to-wi-fi)的 Fluss+ 设备。
- 用于您的 Fluss+ 设备的 [API 密钥](https://support.fluss.io/portal/en/kb/articles/how-to-get-an-api-key-on-fluss-plus)。
- 一个已设置并运行的 [Home Assistant 实例](/home-assistant/installation/)。
- _（可选）_ [远程访问](https://www.home-assistant.io/link/)，以便从任何地方访问您的 Fluss+ 设备。

:::important
为您的 Home Assistant 实例启用远程访问——无论是通过端口转发、隧道、DuckDNS 还是任何其他方法——都会将您的系统暴露到互联网。这会增加未经授权访问、安全入侵或已连接设备（包括您的 Fluss+ 控制装置）遭到入侵的风险。

对于因配置不当、漏洞、弱凭据或外部攻击而可能导致的任何安全问题、数据丢失、设备未经授权控制、财产损失、人身伤害或其他后果，我们概不负责。

只有在您完全了解风险并已实施强安全措施（例如 HTTPS、多因素认证、IP 封禁、定期更新，并且最好使用 VPN 或 [Home Assistant Link](https://www.home-assistant.io/link/) 而不是直接暴露）时，才应设置远程访问。

请完全自行承担风险。如有疑问，请让 Home Assistant 仅在本地运行，避免将其暴露到远程。
:::

## 配置

要将 Fluss+ integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=fluss)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=fluss) 按钮。

- 搜索 **Fluss+** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 支持的功能

每个 Fluss+ 设备都会呈现为一个 [按钮](#button)。如果该设备还安装了开/关状态传感器，则会在按钮旁边添加一个 [cover](#cover) 实体。

### 按钮

Home Assistant 中的按钮代表您有权访问的 Fluss 设备。您可以通过 Wi-Fi 按下某个设备对应的按钮，然后它会向已连接的设备（例如车库门开门器）发送命令。

#### 示例

如果您在 Fluss+ 应用中有权访问三个设备，名称分别为“Home Garage Door”、“Front Gate”和“Office Park”，Home Assistant 将显示三个按钮，每个按钮都用对应的设备名称标注。按下“Home Garage Door”按钮会向连接到您的车库门开门器的 Fluss+ 设备发送命令，然后该设备会触发电机打开/关闭。其他设备也是如此。

### Cover

如果您的 Fluss+ 设备上报状态传感器（已连接电机的打开或关闭状态），Home Assistant 会为其创建一个带有 **Garage** 设备类别的 cover 实体。您可以从 Home Assistant UI 或自动化中打开和关闭该 cover，并查看其当前状态。

如果您尚未安装传感器，并希望查看设备的打开或关闭状态，请参阅 [Fluss+ 传感器安装指南](https://support.fluss.io/portal/en/kb/articles/sensor-set-up-instructions)。

## 数据更新

该集成 轮询 Fluss+ 云 API，每 30 分钟获取一次更新的设备状态。在您打开或关闭某个 cover 后，该集成还会安排一次额外的状态刷新，因此实体状态无需等待下一次计划轮询即可跟上。这确保实体无需等待下一次计划轮询即可反映其新位置。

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

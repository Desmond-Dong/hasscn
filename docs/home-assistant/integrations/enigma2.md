---
title: Enigma2 (OpenWebif)
ha_release: 0.90
ha_domain: enigma2
ha_integration_type: device
ha_category:
  - TV & streaming
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@autinerd'
ha_platforms:
  - media_player
description: 有关如何将运行 OpenWebif 的基于 Enigma2 的机顶盒集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Enigma2 (OpenWebif)

**Enigma2** 集成 允许您控制一台安装了 OpenWebif 插件的基于 Linux 的机顶盒，该机顶盒运行 [Enigma2](https://github.com/oe-alliance/oe-alliance-enigma2)。

[OpenWebif](https://github.com/E2OpenPlugins/e2openplugin-OpenWebif) 是一个面向基于 Enigma2 的机顶盒的开源 Web 界面。

### 前提条件

您的设备需要安装 OpenWebif 插件。在大多数设备上，该插件默认已安装；如果没有，可以通过 Enigma2 发行版中的插件菜单进行安装。

请注意，不支持 OpenWebif 的“Require client cert for HTTPS”（HTTPS 需要客户端证书）设置。

## 配置

要将 Enigma2 (OpenWebif) device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=enigma2)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=enigma2) 按钮。

- 搜索 **Enigma2 (OpenWebif)** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：您设备的 IP 地址或主机名。
- **`Port`**：正在运行的 OpenWebif 服务的端口号。（默认：80）。
- **`Username`**：用户名，在启用 HTTP(S) 身份验证时使用。
- **`Password`**：密码，在启用 HTTP(S) 身份验证时使用。
- **`Uses an SSL certificate`**：是否启用 HTTPS。
- **`Verify SSL certificate`**：是否应验证 SSL 证书。

## 配置选项

该集成提供以下配置选项：

- **`Turn off to deep standby`**：关闭设备时使设备关机（称为深度待机）。**重要**：当设备处于*深度待机*状态时，将无法再访问它！开启设备只能通过以下方式之一：网络唤醒（Wake on LAN）、设备上的电源按钮或遥控器。
- **`Bouquet to use as media source`**：设置用于源列表的节目分组（bouquet）。

## 实体

目前，公开以下实体：

### 媒体播放器

支持以下动作：

- 播放/暂停
- 频道加和频道减（使用媒体播放器控件中的上一曲/下一曲按钮）
- 音量控制
- 通过源列表切换频道

可以通过配置选项配置源列表所用的节目分组。

## 数据更新

该集成默认每 15 秒从设备获取一次数据。

## 故障排除

### 设置时遇到 403.6 IP address rejected 错误

#### 描述

OpenWebif 默认具有保护机制，只有同一子网中的设备才能连接到该设备。

#### 解决方法

有两种可能的解决方案可以解决此问题：

- 启用 HTTP(S) 身份验证（出于安全考虑推荐）
- 启用 OpenWebif 的“Enable access from VPNs”（允许来自 VPN 的访问）设置

:::note
如果您选择在未启用身份验证的情况下启用 VPN 访问，请确保您的网络已得到妥善保护，因为 OpenWebif 并非为面向公网而设计。
:::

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

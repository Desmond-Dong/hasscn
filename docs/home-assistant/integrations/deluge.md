---
title: Deluge
ha_release: 0.57
ha_domain: deluge
ha_integration_type: service
ha_category:
  - NAS & servers
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@tkdrob'
ha_platforms:
  - sensor
  - switch
description: 如何在 Home Assistant 中集成 Deluge 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Deluge

目前 Home Assistant 中支持以下设备类型：

- [传感器](#sensor)
- [开关](#switch)

## 前提条件

要使用此集成，你需要执行以下操作：

1. 在 Deluge 设置中启用以下选项：守护进程 > 允许远程连接
2. 设置完成后，守护进程有一个名为 localclient 的账户。请参阅[此处](https://dev.deluge-torrent.org/wiki/UserGuide/Authentication)以获取本地客户端的密码，或在认证文件中添加一行你自己的用户名和密码。使用其中的一组凭据来验证集成与守护进程的连接。

## 配置

要将 Deluge service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=deluge)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=deluge) 按钮。

- 搜索 **Deluge** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 传感器

`deluge` 平台允许你在 Home Assistant 内使用 [Deluge](https://deluge-torrent.org/) 监控你的下载，并基于这些信息设置自动化。

## 开关

`deluge` 开关平台允许你在 Home Assistant 内控制你的 [Deluge](https://deluge-torrent.org/) 客户端。该平台使你可以将所有种子切换为暂停，然后再将它们全部取消暂停。

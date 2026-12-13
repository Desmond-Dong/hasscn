---
title: PrusaLink
ha_release: 2022.9
ha_domain: prusalink
related:
  - url: https://help.prusa3d.com/article/prusa-connect-and-prusalink-explained_302608
  - title: PrusaLink 文档
  - url: https://help.prusa3d.com/guide/prusalink-and-prusa-connect-setup-mk3-s-_221744
  - title: Prusa MK3 with Raspberry Pi Zero W 的 PrusaLink 安装指南
  - url: https://help.prusa3d.com/guide/prusalink-prusa-connect-with-rpi-3-4-usb-mk2-5-s-mk3-s-_469341
  - title: Prusa MK2.5/MK3 with Raspberry Pi 3/4 的 PrusaLink 安装指南
ha_integration_type: device
ha_category:
  - Printers
ha_iot_class: Local Polling
ha_config_flow: true
ha_platforms:
  - binary_sensor
  - button
  - camera
  - diagnostics
  - sensor
description: 使用 PrusaLink 监控 Prusa 3D 打印机的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# PrusaLink

**PrusaLink** 集成 允许您在 Home Assistant 中监控您的 [Prusa 3D 打印机](https://www.prusa3d.com)及其打印进度。此集成适用于 Prusa MINI/MINI+、Prusa MK3.9/MK4、Prusa XL、Prusa CORE One，以及较旧的基于 Raspberry Pi 的 Prusa MK2.5/MK3。

此集成已更新为使用最新的 v1 API 端点，该端点要求固件版本为 4.7.0 或更高。如果您使用的是 Prusa MINI/MINI+，请确保您的打印机运行固件 5.1.0 或更新版本。此型号无法使用 4.7.x 和 5.0.x 版本的固件。Prusa CORE One 可使用其默认固件。对于 Prusa MK2.5/MK3，此集成要求 PrusaLink 版本为 0.7.2 或更高。

固件更新指南可在此处找到：

 - [Prusa MINI/MINI+](https://help.prusa3d.com/article/firmware-updating-mini-mini_124784)
 - [Prusa MK3.9/MK4/XL](https://help.prusa3d.com/article/how-to-update-firmware-mk4-xl_453086)
 - [Prusa CORE One](https://help.prusa3d.com/article/how-to-update-firmware-core-one-mk4-s-mk3-9-s-mk3-5-s-xl_453086)
 - [Prusa MK2.5/MK3](https://help.prusa3d.com/guide/how-to-update-prusalink-mk2-5-s-mk3-s-_650837)

## 获取主机名、用户名和密码

### Prusa MINI/MINI+/MK3.9/MK4/XL/CORE One

 - 在打印机上，导航至 **Settings**（设置）> **Network**（网络）> **PrusaLink**。
 - 找到设备的 **IP 地址**。或者，您也可以在路由器上查找打印机的 IP 地址或主机名。
 - 请注意，某些型号的用户名可能不可见，因为它被硬编码为 `maker`。
 - 根据您的型号，密码项可能不叫 **Password**（密码），而是 **API key**（API 密钥）。

### Prusa MK2.5/MK3

 - PrusaLink 启动后，设备的 **IP 地址**会显示在打印机 LCD 上。或者，您也可以在路由器上查找打印机的 IP 地址或主机名。
 - 使用您在初始 PrusaLink 设置时输入的**用户名**和**密码**（而非 API 密钥）。

## 配置

要将 PrusaLink device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=prusalink)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=prusalink) 按钮。

- 搜索 **PrusaLink** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：打印机的 IP 地址或主机名。如果省略 `http://` 或 `https://`，集成将使用 `http://`。
- **`Username`**：PrusaLink 用户名。默认为 `maker`，这是某些型号上的固定用户名。在 MK2.5 和 MK3 上，请使用您 PrusaLink 设置中的用户名。
- **`Password`**：PrusaLink 密码。某些型号称之为 **API key**（API 密钥）。在 MK2.5 和 MK3 上，请使用您 PrusaLink 设置中的密码，而非 API 密钥。

## 数据更新

此集成每 30 秒轮询一次打印机。当您按下其某个任务按钮（如暂停或恢复）后，它会在接下来的 30 秒内每 5 秒轮询一次，以便新状态能够快速显示。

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

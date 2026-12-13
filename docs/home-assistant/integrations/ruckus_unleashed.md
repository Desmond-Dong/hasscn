---
title: Ruckus
ha_release: 0.117
ha_domain: ruckus_unleashed
ha_integration_type: hub
ha_category:
  - Routers & network
  - Network presence
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@lanrat'
  - '@ms264556'
  - '@gabe565'
ha_platforms:
  - device_tracker
description: 有关如何将 Ruckus Networks 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Ruckus

**Ruckus** 集成 允许您连接到 [Ruckus](https://www.ruckusnetworks.com/) 接入点。

支持 [Ruckus Unleashed](https://www.ruckusnetworks.com/products/network-control-and-management/controller-less/)、
[Ruckus ZoneDirector](https://support.ruckuswireless.com/products/73)、
[Ruckus SmartZone](https://www.ruckusnetworks.com/products/network-control-and-management/network-controllers/)
和 [Ruckus One](https://www.ruckusnetworks.com/products/network-control-and-management/cloud-managed/)
接入点。运行 Standalone/Solo 固件的接入点不受支持。

目前 Home Assistant 中支持以下设备类型：

- **在线检测** - 该平台会查看连接到接入点的设备，并为每个发现的设备创建一个 `device_tracker`。

## 前提条件

- 用于连接 Ruckus 控制器 Web 仪表盘的 **IP 地址 / 主机名**、**用户名** 和 **密码**。

### Ruckus Unleashed

您可以输入任意接入点的 **IP 地址 / 主机名** 作为主机。
如果您已配置 Unleashed 管理接口，则应改用它。

### Ruckus One

您需要使用 Ruckus One 仪表盘创建一个应用令牌（Application Token）。前往
**Administration** > **Settings** 屏幕底部，选择 **Add Token** 链接。可以随意填写
**Application Name**，例如 `Home Assistant`。**Token Scope** 可以选择 **Read Only**。

当 Home Assistant 提示输入 Ruckus 连接详情时，请使用 Ruckus One
仪表盘页面的完整 URL 作为主机（例如 `https://asia.ruckus.cloud/5dd1000334cc2a01fcf28a740a6c95cf/t/dashboard`），
使用令牌的 **Client ID** 作为用户名，令牌的 **Shared Secret** 作为密码。

## 配置

要将 Ruckus hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ruckus_unleashed)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ruckus_unleashed) 按钮。

- 搜索 **Ruckus** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 选项

要为 Ruckus 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 Ruckus 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此设备的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/device-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

- **`Clients to track`**：选择要跟踪的特定客户端。如果未选择任何客户端，则跟踪所有客户端。之前选择但当前处于离线状态的客户端仍会保留在列表中。

## 已知限制

您可以通过集成选项筛选要跟踪的客户端。但是，目前无法按 Venue 或 Zone 进行筛选，因此该集成可能不适用于大型的多 Venue SmartZone 或 Ruckus One 网络。

如果您为接入点配置了较长的客户端不活动超时时间（Client Inactivity Timeout），那么设备需要等待这么长时间才会被检测为 `not_home`。

## 故障排除

要使该平台正常工作，Ruckus 控制器或 Unleashed 接入点必须能够通过 HTTPS 访问。
如果 Home Assistant 无法连接，请确保您指定的用户能够登录 Web 仪表盘并查看 AP、WLAN 和客户端信息。

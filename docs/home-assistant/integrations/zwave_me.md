---
title: Z-Wave.Me
ha_release: 2022.3
ha_domain: zwave_me
ha_integration_type: hub
ha_category:
  - Smart home hubs
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@lawfulchaos'
  - '@Z-Wave-Me'
  - '@PoltoS'
ha_platforms:
  - binary_sensor
  - button
  - climate
  - cover
  - fan
  - light
  - lock
  - number
  - sensor
  - siren
  - switch
description: 通过 Z-Wave.Me Z-Way 将 Z-Wave 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Z-Wave.Me

**Z-Wave.Me** 集成 允许您通过 [Z-Wave.Me Z-Way](https://z-wave.me/z-way/) 控制 Z-Wave 网络。它将 Z-Way 内置诊断工具的性能和强大功能与 Home Assistant 的灵活性相结合。该集成（integration）将所有 Z-Way 设备引入 Home Assistant，包括 Z-Wave、Zigbee、EnOcean、基于 HTTP 的设备以及其他设备。

## 配置

要将 Z-Wave.Me hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=zwave_me)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=zwave_me) 按钮。

- 搜索 **Z-Wave.Me** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`URL`**：Z-Way 服务器的 IP 地址和端口。您可以在地址前加上 `wss://` 以使用安全的 WebSocket 连接（例如，在使用 `find.z-wave.me` 远程访问服务或带 TLS 的公网 IP 时）。
- **`API Token`**：Z-Way 服务器的 API 访问令牌。要获取令牌，请进入 Z-Way 智能家居 UI，选择 **Menu** > **Settings** > **Users** > **Administrator** > **API token**。

通过 [find.z-wave.me](https://find.z-wave.me) 远程访问服务连接时，您需要使用具有全局作用域的令牌。要创建此类令牌，请在 [find.z-wave.me](https://find.z-wave.me) 登录 Z-Way。

在本地网络中连接到 Z-Way 的示例：

- URL: `192.168.1.39:8083`
- API Token: `/112f7a4a-0051-cc2b-3b61-1898181b9950`

通过 `find.z-wave.me` 远程访问服务连接到 Z-Way 的示例：

- URL: `wss://find.z-wave.me`
- API Token: `0481effe8a5c6f757b455babb678dc0e764feae279/112f7a4a-0051-cc2b-3b61-1898181b9950`

使用静态公网 IP 地址连接到 Z-Way 的示例：

- URL: `wss://87.250.250.242:8083`
- API Token: `/112f7a4a-0051-cc2b-3b61-1898181b9950`

:::warning
要仅授予对某些设备的访问权限，请创建一个新用户并从列表中选择所需的设备，然后使用该用户的 API 令牌。不要使用管理员的 API 令牌。
:::

:::tip
您可以将 Z-Wave.Me UI 及其增强的 Z-Wave 网络诊断工具与 Home Assistant UI 一起使用。
:::

## 硬件要求

Z-Wave.Me Z-Way 需要 Z-Wave.Me 硬件：

- [RaZberry 7](https://z-wave.me/products/razberry/) 和 [RaZberry 7 Pro](https://z-wave.me/products/razberry/)
- [Wiren Board 7](https://z-wave.me/products/wirenboard-7/)
- [Z-Station](https://z-wave.me/products/z-station/)
- [Z-Wave & Zigbee mPCIe](https://z-wave.me/products/mpcie/)
- [RaZberry (old)](https://z-wave.me/products/razberry-old/)
- [UZB1](https://z-wave.me/products/uzb/)
- [Hub1](https://z-wave.me/products/hub/)
- 任何其他基于 Z-Wave.Me 的控制器

## 安装 Z-Way

Z-Wave.Me Z-Way 可在多种平台上运行，包括 Raspberry Pi OS、Linux 和 Windows。请按照 [Z-Way 安装说明](https://z-wave.me/z-way/download-z-way/) 进行设置。

## 迁移到 Z-Way

要从任何其他 Z-Wave 控制器迁移到 Z-Way，请将 Z-Way 作为辅助控制器加入网络（启用安全模式，以便 Z-Way 学习网络密钥）。然后使用 Z-Way 迁移工具使该控制器成为您网络中的主控制器。

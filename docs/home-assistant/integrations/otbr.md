---
title: OpenThread Border Router
ha_release: 2023.2
ha_domain: otbr
ha_integration_type: service
ha_category:
  - Wireless protocols
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@home-assistant/core'
ha_platforms:
  - diagnostics
description: '**OpenThread Border Router** 集成 集成允许从 Python 以及通过 WebSocket 调用 OpenThread 边界路由器的 REST API。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。'
search: false
---

# OpenThread Border Router

**OpenThread Border Router** 集成 集成允许从 Python 以及通过 WebSocket 调用 OpenThread 边界路由器的 REST API。

当安装了适用于 Home Assistant 的 **OpenThread Border Router** 应用（以前称为附加组件（add-on））时，此集成会自动安装。对于 Home Assistant Yellow、Connect&nbsp;ZBT-1 或 Connect&nbsp;ZBT-2，请参考以下步骤：

- [在 Home Assistant Yellow 上启用 Thread](https://support.nabucasa.com/hc/articles/25742476767517)
- [在 Home Assistant Connect ZBT-1 上启用 Thread](https://support.nabucasa.com/hc/sections/26122472719517)
- [在 Home Assistant Connect ZBT-2 上启用 Thread](https://support.nabucasa.com/hc/sections/31260019451421)

手动安装此集成属于高级用例，例如当您运行自己的边界路由器时。如果您确实有这样的用例，请按照以下步骤操作：

## 配置

要将 OpenThread Border Router service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=otbr)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=otbr) 按钮。

- 搜索 **OpenThread Border Router** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

当要求提供 URL 时，请输入边界路由器 REST API 的地址。该 URL 使用纯 HTTP 而非 HTTPS，并包含边界路由器的主机名和端口。标准的 OpenThread 边界路由器在端口 `8081` 上公开其 REST API，因此您的 URL 通常类似于 `http://192.168.1.42:8081`。请将 IP 地址替换为您边界路由器的 IP 地址。

要查看应用文档，请前往 [![Open **Settings** > **Apps** > **OpenThread Border Router** in your Home Assistant instance.](https://my.home-assistant.io/badges/supervisor_addon.svg)](https://my.home-assistant.io/redirect/supervisor_addon/) 并选择 **Documentation** 标签页。

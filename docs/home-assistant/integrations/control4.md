---
title: Control4
ha_release: 0.114
ha_domain: control4
ha_integration_type: hub
ha_category:
  - Smart home hubs
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@lawtancool'
  - '@davidrecordon'
ha_platforms:
  - climate
  - cover
  - light
  - media_player
description: 将 Control4 系统添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Control4

**Control4** 集成 允许您通过本地 Control4 系统控制和监控灯光、Room Media、窗帘和温控设备。您的 Control4 控制器必须运行 OS 3.0+。

## 前提条件

在设置之前，您应在路由器上为 Control4 控制器分配静态 IP 地址/DHCP 保留。Home Assistant 必须能够通过本地网络与控制器通信；不支持 4Sight 远程访问。

此集成所需的用户名和密码与您登录 Control4 移动应用和客户门户 [https://customer.control4.com/](https://customer.control4.com/) 所用的凭据相同。

## 配置

要将 Control4 hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=control4)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=control4) 按钮。

- 搜索 **Control4** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

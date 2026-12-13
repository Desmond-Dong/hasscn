---
title: Local IP Address
ha_release: 0.104
ha_domain: local_ip
ha_category:
  - Routers & network
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@issacg'
ha_platforms:
  - sensor
description: 将本地 IP 地址（Local IP Address）传感器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Local IP Address

**本地 IP 地址**（Local IP Address）集成 将公开你的 Home Assistant 实例的本地（局域网）IP 地址。当你的实例拥有静态公共主机名（例如，你使用 Nabu Casa 服务），但本地局域网地址是动态分配的（例如，通过 DHCP 配置）时，这会很有用。

## 配置

要将 Local IP Address integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=local_ip)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=local_ip) 按钮。

- 搜索 **Local IP Address** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

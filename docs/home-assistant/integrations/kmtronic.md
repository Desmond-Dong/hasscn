---
title: KMtronic
ha_release: 2021.3
ha_domain: kmtronic
ha_integration_type: device
ha_category:
  - Plugs & switches
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@dgomes'
ha_platforms:
  - switch
description: 集成 KMTronic 设备 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# KMtronic

将 [KMtronic 设备](https://www.kmtronic.com/)集成到 Home Assistant 中。KMtronic 提供多种可通过局域网控制的 IP 联网继电器。此集成将每个继电器映射为单独的设备，让您能够控制家中的各个区域（例如，使用每个继电器控制不同的花园洒水区域，或从中央配电板控制您房屋的电力分配）。

## 配置

要将 KMtronic device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=kmtronic)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=kmtronic) 按钮。

- 搜索 **KMtronic** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

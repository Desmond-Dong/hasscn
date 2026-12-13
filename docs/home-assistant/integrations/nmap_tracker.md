---
title: Nmap Tracker
ha_release: 0.7
ha_domain: nmap_tracker
ha_category:
  - Network presence
ha_iot_class: Local Polling
ha_config_flow: true
ha_platforms:
  - device_tracker
  - diagnostics
description: 将 Nmap 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Nmap Tracker

作为基于路由器的设备追踪的替代方案，可以使用 Nmap 直接扫描网络中的设备。要扫描的 IP 地址可以用 Nmap 能理解的任何格式指定，包括网络前缀表示法（`192.168.1.1/24`）和范围表示法（`192.168.1.1-255`）。

:::note
请记住，现代智能手机在空闲时通常会关闭 WiFi。像这样简单的追踪器单独使用时可能并不可靠。
:::

## 配置

要将 Nmap Tracker integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nmap_tracker)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nmap_tracker) 按钮。

- 搜索 **Nmap Tracker** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

一个自定义 Nmap 扫描器的示例：
![nmap customization example](/home-assistant/images/integrations/nmap/nmap_customization_example.png)

- **`Network addresses to scan`**：使用 [CIDR 表示法](https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing)指定要扫描的网络范围。在上面的示例中，将扫描从 `192.168.100.0` 到 `192.168.103.255` 的地址。
- **`Minimum number of minutes between scans of active devices`**：扫描的频率。数值越小，检测设备连接和断开的速度越快，但通常以设备电池续航为代价。上面的示例将每分钟扫描一次。
- **`Network addresses to exclude from scanning`**：不扫描的 IP 地址列表，以逗号分隔。上面的示例将跳过 `192.168.100.150`。
- **`Raw configurable scan options for Nmap`**：Nmap 命令行参数，可用于配置 Nmap 扫描网络的方式。更多详情请参阅 [Nmap 参考指南](https://nmap.org/book/man.html)。

有关如何配置要追踪的人员的说明，请参阅[设备追踪器集成页面](/home-assistant/integrations/device_tracker/)。

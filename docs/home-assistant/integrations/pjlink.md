---
title: PJLink
ha_release: 0.76
ha_domain: pjlink
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_integration_type: device
ha_category:
  - TV & streaming
ha_iot_class: Local Polling
ha_config_flow: true
ha_platforms:
  - media_player
description: 将支持 PJLink 的投影仪集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# PJLink

**PJLink** 集成 集成允许您通过 [PJLink 协议](https://pjlink.jbmia.or.jp/english/index.html) 从 Home Assistant 控制 PJLink 兼容的投影仪。

## 配置

要将 PJLink device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=pjlink)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=pjlink) 按钮。

- 搜索 **PJLink** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：设备的 IP 地址或主机名。例如：`192.168.1.2`
- **`Port`**：设备上 PJLink 服务运行的端口。
- **`Password`**：用于向投影仪进行身份验证的密码。

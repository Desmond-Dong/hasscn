---
title: mutesync
ha_release: 2021.5
ha_domain: mutesync
ha_integration_type: service
ha_category:
  - Computers & network
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@currentoor'
ha_platforms:
  - binary_sensor
description: 将 mütesync 按钮与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# mutesync

:::important
此集成所依赖的 **mutesync** 桌面应用已于 [2024 年 11 月 16 日停止服务](https://mutesync.com/download)。mütesync 此后被 MuteMe 收购，MuteSync 设备现在通过 MuteMe 软件获得支持，但该软件不再提供兼容的 API。

因此，已无法再新建此集成的配置。依赖 mütesync 桌面应用的现有安装可能仍能继续工作一段时间，但一旦您迁移到 MuteMe 软件，它们将停止工作。
:::

Home Assistant 的 **mutesync** 集成连接到 [mütesync 虚拟按钮](https://mutesync.com/)。mütesync 托盘应用可与 Zoom、Google Meet、Discord 和 Teams 等流行的视频会议工具配对。

通过此集成，Home Assistant 可以跟踪您是否正在开会以及麦克风是否静音。

目前 Home Assistant 支持以下平台：

- 二进制传感器（binary sensor）：麦克风静音/取消静音，以及会议进行中/未进行

## 配置

要将 mutesync service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=mutesync)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=mutesync) 按钮。

- 搜索 **mutesync** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

在设置集成时，界面会要求输入 **Host**（主机）。这是运行 mütesync 的机器的主机名或 IP 地址，很可能是您的台式电脑。

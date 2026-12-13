---
title: Soundavo WS66i 6-Zone Amplifier
ha_release: 2022.6
ha_domain: ws66i
ha_integration_type: device
ha_category:
  - Speakers & audio
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@ssaenger'
ha_platforms:
  - media_player
description: 有关如何将 WS66i 6 区家庭音频控制器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Soundavo WS66i 6-Zone Amplifier

**Soundavo WS66i 6 区功放**集成允许您通过本地网络控制 [Soundavo 全屋音频功放](https://www.soundavo.com/products/ws-66i)。这款功放是 [Monoprice](https://www.monoprice.com/product?p_id=10761) 所售功放的升级版，增加了 2 个内置无线流媒体播放器和 1 个用于局域网控制的以太网端口。

## 配置

要将 Soundavo WS66i 6-Zone Amplifier device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ws66i)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ws66i) 按钮。

- 搜索 **Soundavo WS66i 6-Zone Amplifier** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 配置说明

在提示连接设备时，输入 WS66i 功放的 IP 地址并点击提交。系统将检测已连接的功放数量，并将每个区域呈现为一个实体。

- 1 台功放：区域 11..16
- 2 台功放：区域 11..16、区域 21..26
- 3 台功放：区域 11..16、区域 21..26、区域 31..36

检测到后，您可以将它们添加到某个区域（area）。

## 音源管理

您可以通过集成卡片中的 **CONFIGURE** 按钮来配置音源名称。

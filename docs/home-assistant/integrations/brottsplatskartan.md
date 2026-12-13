---
title: Brottsplatskartan
ha_release: 0.85
ha_domain: brottsplatskartan
ha_integration_type: service
ha_category:
  - Local services
  - News & social media
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@gjohansson-ST'
ha_platforms:
  - sensor
description: 如何将 brottsplatskartan.se 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Brottsplatskartan

**Brottsplatskartan** 集成 集成可用于追踪某一区域内报告的事件。事件包括所有报告给 [Brottsplatskartan](https://brottsplatskartan.se) 的内容。该传感器仅统计当天的事件。

## 配置

要将 Brottsplatskartan service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=brottsplatskartan)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=brottsplatskartan) 按钮。

- 搜索 **Brottsplatskartan** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 说明

### 区域

Brottsplatskartan 会捕获某个地区（例如 Stockholms län）内的所有事件。如果定义了区域（area）参数，则任何经纬度参数都会被忽略。

### 经纬度

使用经纬度监控某个区域时，半径固定为 5 公里。无法显式地将半径设置为其他值。

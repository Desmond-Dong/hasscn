---
title: Ondilo ICO
ha_release: 2021.2
ha_domain: ondilo_ico
ha_integration_type: hub
ha_category:
  - Pools & spas
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@JeromeHXP'
ha_platforms:
  - sensor
description: 有关如何配置 Ondilo ICO 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Ondilo ICO

[Ondilo](https://ondilo.com/en/) 的 ICO 是一个小型联网设备，只需将其放入泳池或水疗池中即可。ICO 会持续分析您泳池/水疗池的水质，并通过其应用程序通知您。ICO 提供个性化建议，让您在合适的时间以合适的比例使用合适的产品。

目前 Home Assistant 支持以下信息：

- 水温
- 氧化还原电位（ORP/Redox）
- pH
- TDS（总溶解固体）或盐度
- 电池
- RSSI

系统将为上述所有数据创建传感器实体。

## 前提条件

- **Ondilo 移动应用**的密码。
   - 用于登录 Ondilo 网站的密码通常无法用于 Home Assistant/API 身份验证，因为它未与 API 关联。

## 配置

要将 Ondilo ICO hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ondilo_ico)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ondilo_ico) 按钮。

- 搜索 **Ondilo ICO** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 已知限制

- 尚不支持建议功能。

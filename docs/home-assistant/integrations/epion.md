---
title: Epion
ha_release: 2024.2
ha_domain: epion
ha_integration_type: hub
ha_category:
  - Air quality
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@lhgravendeel'
ha_platforms:
  - sensor
description: 将 Epion Air CO2 传感器与 Home Assistant 集成的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Epion

将 Epion Air 传感器集成到 Home Assistant 中。

[Epion](https://www.epion.nl/) 帮助您了解空气质量，人人都能轻松使用。

需要已配置的 Epion Air 设备，以及一个有权访问该设备的 Epion 账户。

## 前提条件

Epion API 令牌（token）设置。

1. 登录 [Epion](https://www.epion.nl/)。
2. 在左侧菜单中选择 [Integrations](https://epion.nl/dashboard/integrations)。
3. 如果尚未看到令牌，请选择 **Generate new Token** 以创建新令牌。
4. 复制生成的令牌。该令牌是由连字符分隔的一组字母数字字符，以 "a/" 开头。

现在可以使用此 API 令牌激活 Epion 集成。

所有已连接的设备都将显示二氧化碳（CO2）浓度、温度、相对湿度和气压的实体（entity）。

## 配置

要将 Epion hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=epion)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=epion) 按钮。

- 搜索 **Epion** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

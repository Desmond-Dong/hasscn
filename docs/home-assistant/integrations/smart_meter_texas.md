---
title: Smart Meter Texas
ha_release: 0.115
ha_domain: smart_meter_texas
ha_integration_type: hub
ha_category:
  - Meters & monitoring
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@grahamwetzler'
ha_platforms:
  - sensor
description: 将 Smart Meter Texas 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Smart Meter Texas

[Smart Meter Texas](https://www.smartmetertexas.com/) 集成 允许德克萨斯州居民将其电表集成到 Home Assistant 中。此集成将为每个电表创建一个显示当前读数的传感器。

这个传感器本身并不特别有用。但是，结合 [`utility_meter`](/home-assistant/integrations/utility_meter/) 传感器，您可以获取例如一个月内的用电量。

## 设置

任何德克萨斯州的电力用户都可以注册账户。

1. 访问 [Smart Meter Texas](https://www.smartmetertexas.com/)
2. 选择 _Sign Up_
3. 选择 _residential_ 作为您的账户类型
4. 您需要以下详细信息，这些信息可以在您的电费账单上找到。
    - 您的零售电力供应商的名称
    - 您的电表编号
    - 您的 ESIID（电力服务标识符）

:::note
由于 API 限制，此传感器每小时刷新一次。限制为每个日历日 24 次电表读数。
:::

## 配置

要将 Smart Meter Texas hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=smart_meter_texas)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=smart_meter_texas) 按钮。

- 搜索 **Smart Meter Texas** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

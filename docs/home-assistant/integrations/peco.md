---
title: PECO Outage Counter
ha_release: 2022.4
ha_domain: peco
ha_integration_type: service
ha_category:
  - Local services
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@IceBotYT'
ha_platforms:
  - binary_sensor
  - sensor
description: 获取您所在县的停电数量 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# PECO Outage Counter

PECO 是一家为费城都会区提供电力的公共事业公司。

要了解更多关于 PECO 的信息，请访问[**他们的关于页面**](https://www.peco.com/AboutUs/Pages/Default.aspx)。

:::note
此集成仅适用于 PECO 客户。要查看您所在的县是否受支持，请查看[**他们的停电地图**](https://www.peco.com/Outages/CheckOutageStatus/Pages/OutageMap.aspx)。

PECO 是 Exelon Business Services Co., LLC 的注册商标
:::

## 配置

要将 PECO Outage Counter service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=peco)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=peco) 按钮。

- 搜索 **PECO Outage Counter** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 可用实体

PECO Outage Counter 集成允许您获取任意县当前的停电数量，以及整个运营区域的总数。

- **Outage Count（停电数量）**：这将返回某个县或整个运营区域当前的停电数量。
- **Smart Meter（智能电表）**：这可以使用部分电表的智能电表功能来验证电力是否正在输送到您的家中。

此集成将创建以下 6 个实体：

- 一个显示您所在县有多少停电的传感器。
- 一个显示断电客户总数的传感器。
- 一个显示该县服务客户总数的传感器。
- 一个显示断电客户百分比的传感器。
- 一个显示当您打开在线停电地图时出现的警报的传感器。
- 一个返回您电表状态的二进制传感器（binary sensor）。

## 配置

要将 PECO Outage Counter service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=peco)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=peco) 按钮。

- 搜索 **PECO Outage Counter** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

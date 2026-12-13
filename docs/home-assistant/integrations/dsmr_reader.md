---
title: DSMR Reader
ha_release: 0.103
ha_domain: dsmr_reader
ha_integration_type: device
ha_category:
  - Meters & monitoring
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@sorted-bits'
  - '@glodenox'
  - '@erwindouna'
ha_platforms:
  - diagnostics
  - sensor
description: 关于如何集成 DSMR Reader 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# DSMR Reader

**DSMR Reader** 集成 集成允许您轻松添加 [DSMR Reader](https://dsmr-reader.readthedocs.io/en/latest/)（Dutch Smart Meter Requirements Reader）发布到 MQTT 的所有传感器。它会为 MQTT 主题中的每个字段添加一个单独的传感器，命名为 `sensor_dsmr_<mqtt_topic>`。

## 前提条件

要使用此 DSMR Reader 传感器集成，您需要有一个正在运行的 DSMR Reader 实例，以及一个用于发送传感器数据的 MQTT 代理（broker）。

1. 如果尚未添加，请在 Home Assistant 中添加 MQTT 代理集成
2. 在 DSMR Reader 应用程序中配置 MQTT 代理
3. 在 DSMR Reader 管理页面中启用以下数据源，并使用默认映射：
   - Day consumption（每日消耗）：Split topic
   - Gas consumption（燃气消耗）：Split topic
   - Meter Statistics（电表统计）：Split topic
   - Quarter-hour peak consumption（一刻钟峰值消耗）：Split topic
   - Telegram：Split topic

## 配置

要将 DSMR Reader device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=dsmr_reader)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=dsmr_reader) 按钮。

- 搜索 **DSMR Reader** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 配置能源仪表盘

最建议的做法是不要使用“total”和“daily”数据源。常规的“reading”传感器为 Home Assistant 提供最稳定的数据来源。这些 MQTT 值属于 DSMR Reader 中“Telegram: Split topic”的 MQTT 值的一部分，因此请确保启用它们。

| 部分             | 需要配置的传感器                            |
| ---------------- | ------------------------------------------- |
| 电网消耗         | Low tariff usage、High tariff usage         |
| 回馈电网         | Low tariff returned、High tariff returned   |
| 燃气消耗         | Gas meter usage                             |

## 与 DSMR 集成的区别

此集成依赖于已有的 DSMR Reader 应用程序设置。它处理由 MQTT 发布功能触发的事件，以在 Home Assistant 中创建传感器实体。此集成使用发布在 MQTT 代理上的数据，无论该应用程序是如何安装或安装在哪里。相比之下，[DSMR](/home-assistant/integrations/dsmr/) 集成直接在 Home Assistant 内连接智能电表，不使用 DSMR Reader 应用程序。

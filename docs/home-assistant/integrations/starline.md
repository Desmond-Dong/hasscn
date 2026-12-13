---
title: StarLine
ha_release: 0.103
ha_domain: starline
ha_integration_type: hub
ha_category:
  - Cars & EVs
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@anonym-tsk'
ha_platforms:
  - binary_sensor
  - button
  - device_tracker
  - lock
  - sensor
  - switch
description: 如何将您的 StarLine 账户与 Home Assistant 对接的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# StarLine

**StarLine** 集成 集成（integration）可让您从 [StarLine 门户](https://my.starline.ru/)获取您的 [StarLine](https://www.alarmstarline.com/) 安全系统的数据。您需要一个可用的 StarLine 账户。

此集成提供以下平台：

- 二进制传感器：手刹、引擎盖、后备箱、警报状态、车门锁定状态、免提、空挡、禁止移动状态、点火状态和自动启动状态。
- 设备追踪器：您汽车的位置。
- 锁：控制您汽车的车锁。
- 传感器：电池电量、SIM 卡余额、GSM 信号强度、GPS 卫星数量、燃油量、里程、OBD 错误、车内温度和发动机温度。
- 开关：启动/停止发动机、加热器（webasto）、附加通道和服务模式。
- 按钮：鸣笛、flex logic 和恐慌模式。
- 动作：更新状态、设置更新频率。更多详情请见[此处](#actions)。

## 前提条件

在 [StarLine 开发者个人资料](https://my.starline.ru/developer)中创建一个新应用。

:::note
此集成会向 StarLine 服务器发起 API 调用以获取数据。它只获取在 API 调用时刻有效的最新一组数值。这意味着该集成不会在 API 调用之间检索或存储数值、StarLine 事件或参数。
您每天最多可以进行 1000 次 API 调用，也就是说大约每 86 秒可以调用一次。
默认情况下，集成的状态每 3 分钟更新一次，OBD 信息每 3 小时更新一次，即每天 488 次调用。
不建议将更新间隔设置为小于 90 秒。
:::

## 配置

要将 StarLine hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=starline)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=starline) 按钮。

- 搜索 **StarLine** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 免责声明

本软件与 ScPA StarLine Ltd. 无任何关联，也未获得其认可。

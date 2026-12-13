---
title: Yale Smart Living
ha_release: 0.78
ha_domain: yale_smart_alarm
ha_integration_type: hub
ha_category:
  - Alarm systems
  - Locks & access
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@gjohansson-ST'
ha_platforms:
  - alarm_control_panel
  - binary_sensor
  - button
  - diagnostics
  - lock
  - select
  - sensor
  - switch
description: 有关如何将 Yale Smart Alarm 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Yale Smart Living

**Yale Smart Living** 集成 集成通过 Yale 的 API 提供 Yale Smart Alarm 系统和 Smart Hub 的连接功能。

目前 Home Assistant 支持以下设备类型：

- 报警控制面板
- 二进制传感器
- 按钮
- 锁
- 选择器
- 传感器
- 开关

## 配置

要将 Yale Smart Living hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=yale_smart_alarm)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=yale_smart_alarm) 按钮。

- 搜索 **Yale Smart Living** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 报警控制面板

提供的动作为 `armed_away`、`armed_home` 和 `disarmed`。

操作报警系统无需输入代码。

## 二进制传感器

支持门窗接触传感器：

- 门窗处于打开或关闭状态。
- 接触传感器电池电量低。

## 按钮

支持按下紧急按钮以触发报警。请小心操作，因为再次按下并不会重置/关闭紧急模式。

## 锁

锁平台解锁时需要输入代码，但上锁时无需代码。

## 选择器

支持设置锁的音量，可用选项为 "High"、"Low" 和 "Off"。该实体仅适用于受支持的门锁。

## 传感器

支持烟雾探测器的温度传感器。

## 开关

支持启用/禁用门锁的自动上锁功能。该实体仅适用于受支持的门锁。

该 集成 集成可以配置为提供一个默认代码（在未提供代码时使用），以及所需的代码位数。

---
title: SleepIQ
ha_release: 0.29
ha_domain: sleepiq
ha_integration_type: hub
ha_category:
  - Health & wellbeing
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@mfugate1'
  - '@kbickar'
ha_platforms:
  - binary_sensor
  - button
  - diagnostics
  - light
  - number
  - select
  - sensor
  - switch
description: 关于如何在 Home Assistant 中集成 SleepIQ 床垫的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# SleepIQ

**SleepIQ** 集成 集成（integration）可让你通过 [SleepIQ by SleepNumber](https://www.sleepnumber.com/pages/sleepiq-sleep-tracker) 集成你的 SleepNumber 床垫。

## 前提条件

使用此集成（integration）需要拥有 [SleepIQ](https://sleepiq.sleepnumber.com/) 账户。

## 配置

要将 SleepIQ hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sleepiq)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sleepiq) 按钮。

- 搜索 **SleepIQ** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 支持的设备类型

目前 Home Assistant 支持以下平台，具体取决于床垫的功能：

- 二进制传感器 - 查看每侧的占用情况
- 按钮 - 校准床垫
- 按钮 - 停止气泵
- 灯 - 控制受支持型号上的灯光
- 数字 - 查看/设置床架的执行器位置
- 数字 - 查看/设置每侧的软硬度
- 数字 - 查看/设置每侧的偏好软硬度
- 选择 - 选择床架预设位置
- 选择/数字 - 设置足部加热模式和超时时间
- 选择/数字 - 设置核心气候加热/制冷模式和超时时间
- 传感器 - 查看每侧的压力
- 传感器 - 查看床垫每侧昨晚的睡眠评分、睡眠时长（在床时间）、就寝时间、醒来时间、平均心率、平均呼吸频率和心率变异性
- 传感器 - 查看每侧昨晚的安睡、翻身、离床和入睡所需时长
- 开关 - 切换隐私模式
- 开关 - 在受支持的床垫上为每侧切换 Responsive Air（自动调节软硬度）

## 注意事项

- 如果你使用基于 DNS 的广告拦截器（如 Pi-hole），在 Home Assistant 中配置此项时可能需要暂时禁用它。
- Sleep Number 床垫会与 **sleepnumber.com** 上的端点以及 AWS Firehose 数据收集服务 **firehose.us-east-1.amazonaws.com** 进行通信。

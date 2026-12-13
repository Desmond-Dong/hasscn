---
title: APsystems
ha_release: 2024.6
ha_domain: apsystems
ha_integration_type: device
ha_category:
  - Solar & batteries
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@mawoka-myblock'
  - '@SonnenladenGmbH'
ha_platforms:
  - binary_sensor
  - number
  - sensor
  - switch
description: 在本地控制和监测您的 APsystems EZ1 微型逆变器，无需云端 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# APsystems

**APsystems** 集成 集成允许您读取 [APsystems EZ1](https://emea.apsystems.com/diy/ez1/) 微型逆变器的数据。它还允许您将输出限制设置为 30 瓦以上的任意数值。

## 传感器

### 数值传感器

| 传感器 ID | 单位 | 描述
|---|---| ---|
| total_power | W | 逆变器的当前总输出
| lifetime_production_p1 | kWh | 第一个输入的累计发电量
| lifetime_production_p2 | kWh | 第二个输入的累计发电量
| lifetime_production | kWh | 两个输入合计的累计发电量
| total_power_p1 | W | 第一个输入的当前输入功率
| total_power_p2 | W | 第二个输入的当前输入功率
| today_production | kWh | 两个输入合计的今日发电量
| today_production_p1 | kWh | 第一个输入的今日发电量
| today_production_p2 | kWh | 第二个输入的今日发电量

### 二进制传感器

| 传感器 ID  | 描述
|---|---|
| off_grid_status | 逆变器未连接到电网时开启
| dc_1_short_circuit_error_status | 第一个输入检测到短路
| dc_2_short_circuit_error_status | 第二个输入检测到短路
| output_fault_status | 因任何错误而停用输出

## 设置

| 设置 ID | 类型 | 描述
|---|---|---|
| inverter_status | switch | 启用或禁用逆变器的输出
| output_limit | number | 设置逆变器的最大输出

## 闪存耐久性

有讨论指出，过度使用 `output_limit` 设置会缩短逆变器的使用寿命。APsystems 官方已向我确认了这一点，同时也表示较新的硬件版本不存在此问题，而较旧的版本最多应每 300 秒更新一次。较新的逆变器序列号以 `Ex701` 开头，因此即使比每 300 秒更频繁地设置 `output_limit` 也不会有闪存磨损的风险。

## 前提条件

请确保本地 API 已激活并设置为 **Continuously**（持续）。为此，请使用应用程序通过蓝牙连接到逆变器，然后前往 **Settings**（设置）> **Local Mode**（本地模式），将 **Enable Local Mode**（启用本地模式）开关打开，并确保将其设置为 **Continuously**（持续）。

:::note
如果 APsystems 应用程序中看不到 **Settings** > **Local Mode**，则设备可能仍连接到 APsystems 云端。

要使 **Settings** > **Local Mode** 可用：

1. 在移动设备上打开 APsystems 应用程序。
2. 在应用程序中退出您的 APsystems 云端账户。
3. 如果应用程序特别要求您从云端移除设备以便在本地使用，请按照屏幕上的步骤操作。
4. 退出登录后，直接通过蓝牙重新连接到逆变器。

当您仅通过蓝牙连接时，应用程序中应该可以看到 **Settings** > **Local Mode**。
:::

## 配置

要将 APsystems device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=apsystems)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=apsystems) 按钮。

- 搜索 **APsystems** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

---
title: Zeversolar
ha_release: 2023.2
ha_domain: zeversolar
ha_integration_type: device
ha_category:
  - Solar & batteries
ha_iot_class: Local Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@kvanzuijlen'
  - '@mhuiskes'
ha_platforms:
  - diagnostics
  - sensor
description: 关于如何在 Home Assistant 中配置 Zeversolar 集成的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Zeversolar

**Zeversolar** 集成 使用设备的本地 IP 来获取信息，例如当前功率和今日总发电量。
此 集成 允许您收集并保存数据，为您的 Zeversolar 发电情况提供历史概览。

## 前提条件

您需要一台已连接到太阳能电池板和 Wi-Fi 的 Zeversolar 逆变器。此外，您还需要获取 Zeversolar 的 IP 地址。

## 配置

要将 Zeversolar device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=zeversolar)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=zeversolar) 按钮。

- 搜索 **Zeversolar** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：Zeversolar 逆变器的主机名或 IP 地址。

## 传感器类型

配置完成后，该 集成 将为每台已配置的逆变器创建两个传感器：

- 今日发电量，单位为 `kWh`（千瓦时）
- 当前功率，单位为 `W`（瓦特）

## 数据更新

该集成 轮询 每分钟轮询一次逆变器。

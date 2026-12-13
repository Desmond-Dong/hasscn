---
title: Sensoterra
ha_release: 2024.10
ha_domain: sensoterra
ha_integration_type: hub
ha_category:
  - Garden & plants
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@SanderBakkumCuriousInc'
  - '@curious-florian'
  - '@markruys'
ha_platforms:
  - sensor
description: 关于如何将您的 Sensoterra 探针与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Sensoterra

此集成通过 HTTPS 使用公开的 [Sensoterra Customer API](https://monitor.sensoterra.com/api/v3/) 与您的 [Sensoterra](https://sensoterra.com) 土壤湿度探针通信。

## 前提条件

土壤湿度探针可在 Sensoterra.com 购买。在 Sensoterra 应用中创建一个免费账户并注册您的探针。Sensoterra Home Assistant 集成需要您的凭据来获取访问令牌（token），以访问您的探针数据。

## 配置

要将 Sensoterra hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sensoterra)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sensoterra) 按钮。

- 搜索 **Sensoterra** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 传感器

该集成为每个探针提供以下传感器：

- 土壤湿度（以体积百分比或 SI 单位表示）
- 温度（摄氏度）
- LoRaWAN 信号强度（RSSI 电平）
- 电池电量（100%、50% 或 10% 的近似值）
- 最后在线时间戳

通常，土壤湿度探针每小时测量一次。Home Assistant 集成每 15 分钟轮询一次此数据。

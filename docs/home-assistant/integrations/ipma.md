---
title: Instituto Português do Mar e Atmosfera (IPMA)
ha_release: 0.72
ha_domain: ipma
ha_integration_type: service
ha_category:
  - Forecasts
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@dgomes'
ha_platforms:
  - diagnostics
  - sensor
  - weather
description: 关于如何将 Instituto Português do Mar e Atmosfera 天气状况集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Instituto Português do Mar e Atmosfera (IPMA)

**IPMA** 集成 使用 [Instituto Português do Mar e Atmosfera](https://www.ipma.pt/) 作为当前和预报气象数据的来源。

目前 Home Assistant 支持以下设备类型：

- 传感器（sensor）
  - 您所在地区的火灾风险
  - 您所在地区的紫外线指数
  - 您所在地区的天气警报
- 天气（weather）（当前状态和预报）

## 配置

要将 Instituto Português do Mar e Atmosfera (IPMA) service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ipma)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ipma) 按钮。

- 搜索 **Instituto Português do Mar e Atmosfera (IPMA)** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

天气实体提供 *每小时*（72小时）和 *每日*（10天）两种预报。

## 天气警报传感器

天气警报传感器显示您所在地区当前生效的最严重的 IPMA 天气警报。其状态为 `green`、`yellow`、`orange` 或 `red` 之一，其中 `green` 表示当前没有生效的警报。IPMA 已发布但尚未开始的警报不会被纳入考虑。

当有警报生效时，传感器具有以下属性：

| 属性 | 描述 |
| --------- | ----------- |
| `awarenessTypeName` | 警报类型，例如 `Precipitação` 或 `Vento`。 |
| `awarenessLevelID` | 警报级别。 |
| `text` | 来自 IPMA 的警报描述。 |
| `startTime` | 警报开始时间，UTC。 |
| `endTime` | 警报结束时间，UTC。 |
| `idAreaAviso` | 地区的 IPMA 代码，例如 Leiria 的 `LRA`。 |

---
title: Météo-France
ha_release: 0.89
ha_domain: meteo_france
ha_integration_type: service
ha_category:
  - Forecasts
  - Public warnings
ha_iot_class: Cloud Polling
ha_quality_scale: gold
ha_config_flow: true
ha_codeowners:
  - '@oncleben31'
  - '@Quentame'
ha_platforms:
  - diagnostics
  - sensor
  - weather
description: 有关如何在 Home Assistant 中集成 Météo-France 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Météo-France

**Météo-France** 集成 集成使用来自 [Météo-France](https://meteofrance.com/) 的气象数据，为世界上任何地点提供天气预报，重点关注法国。您可以添加一个或多个地点。

对于每个地点，它会提供一个包含当前状况和预报的天气实体，以及用于当前天气、未来一小时内预计降雨和省份天气警报的传感器。

## 使用场景

- 当 Météo-France 为您所在的省份发布橙色或红色天气警报时收到通知。
- 在强风来临前关闭百叶窗或收起花园家具。
- 当一小时内预计有雨时，跳过给花园浇水。
- 在仪表盘上显示您家或度假地点的天气预报。

## 配置

要将 Météo-France service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=meteo_france)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=meteo_france) 按钮。

- 搜索 **Météo-France** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`City`**：您想要天气预报的地点的邮政编码或城市名称。仅支持法国的邮政编码。如果多个城市与您的搜索匹配，请从列表中选择正确的一个。

## 支持的功能

### 天气

天气实体显示当前状况，并提供每日和每小时的预报。可将其与[天气预报卡片](/home-assistant/dashboards/weather-forecast/)或 [`weather.get_forecasts`](/home-assistant/actions/weather.get_forecasts/) 动作一起使用。

### 传感器

为每个地点创建以下传感器：

|实体|描述|默认启用|
|------|-----------|------------------|
|`cloud`|当前云量（%）|是|
|`daily_original_condition`|当天的天气状况，由 Météo-France 描述|否|
|`freeze_chance`|未来几小时气温低于 0°C 的概率|是|
|`humidity`|当前湿度（%）|是|
|`next_rain`|如果预计在未来一小时内降雨，则为下次降雨的日期和时间|是|
|`original_condition`|当前天气状况，由 Météo-France 描述|否|
|`precipitation`|当天预计的降水量（毫米）|是|
|`pressure`|当前气压（百帕）|否|
|`rain_chance`|未来几小时降雨的概率|是|
|`snow_chance`|未来几小时降雪的概率|是|
|`temperature`|当前温度（°C）|否|
|`uv`|当天的紫外线指数|是|
|`weather_alert`|省份的天气警报级别（[见下文](#about-the-weather_alert-sensor)）|是|
|`wind_gust`|当前阵风风速（公里/小时）|否|
|`wind_speed`|当前风速（公里/小时）|否|

默认禁用的传感器显示的值是天气实体已经提供的。要使用它们，请[启用它们](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

#### 关于 `next_rain` 传感器

属性给出了未来一小时内预计的降雨类型，以 5 到 10 分钟为间隔：

- `forecast_time_ref`：预报的开始时间，为 ISO 格式的 UTC 时间戳。
- `1_hour_forecast`：每个时间间隔的降雨类型。

降雨类型来自 Météo-France，为法语。迄今为止看到的值有 `Temps sec`、`Pluie faible`、`Pluie modérée` 和 `Pluie forte`。

示例：

```yaml
forecast_time_ref: '2020-08-20T19:25:00+00:00'
1_hour_forecast:
  0 min: Temps sec
  5 min: Temps sec
  10 min: Temps sec
  15 min: Temps sec
  20 min: Temps sec
  25 min: Pluie faible
  35 min: Pluie faible
  45 min: Pluie modérée
  55 min: Pluie modérée
```

#### 关于 `weather_alert` 传感器

状态是该城市所在省份的最高警报级别：`green`、`yellow`、`orange` 或 `red`。Home Assistant 会以您的语言显示它。属性给出了每种天气事件（如风、雨或雷暴）的警报级别。它们来自 Météo-France，为法语。

## 数据更新

该集成 轮询 Météo-France 获取新数据：

- 预报和当前状况：每 15 分钟一次。
- 未来一小时内降雨：每 5 分钟一次。
- 天气警报：每 15 分钟一次。

## Météo-France 自动化示例

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

以下示例使用名为 Paris 的地点的实体。请将它们替换为您自己的实体。

### 自动化：在橙色或红色天气警报时通知

当您所在省份的天气警报变为橙色或红色时，此自动化会发送通知。

- **触发器**：状态改变
  - **实体**：Paris Weather alert
  - **到**：Orange、Red
- **动作**：发送通知消息
  - **消息**：`Météo-France weather alert: {{ state_translated('sensor.paris_weather_alert') }}`

<details>
<summary>天气警报通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify on Météo-France weather alert"
  triggers:
    - trigger: state
      entity_id: sensor.paris_weather_alert
      to:
        - "orange"
        - "red"
  actions:
    - action: notify.notify
      data:
        message: "Météo-France weather alert: {{ trigger.to_state.state }}"
```

</details>

</details>

### 自动化：当预计一小时内降雨时通知

<details>
<summary>降雨通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when rain is coming"
  triggers:
    - trigger: state
      entity_id: sensor.paris_next_rain
      from: "unknown"
      not_to: "unavailable"
  actions:
    - action: notify.notify
      data:
        message: "Rain expected at {{ as_timestamp(trigger.to_state.state) | timestamp_custom('%H:%M') }}"
```

</details>

</details>

## 已知限制

- 天气警报仅适用于法国本土和安道尔。
- 每个省份只有一个城市提供天气警报传感器。如果您在同一省份添加多个城市，只有第一个会获得该传感器。
- 未来一小时的降雨预报仅在 Météo-France 覆盖的区域可用。
- 概率传感器仅在 Météo-France 为该地点提供此数据时才会创建。
- 天气描述、降雨类型和每种天气事件的警报级别来自 Météo-France，始终为法语。

## 故障排除

### 城市搜索无结果

请尝试使用邮政编码代替城市名称，或使用附近城市的名称。仅支持法国的邮政编码。

### 缺少天气警报传感器

该城市位于法国本土和安道尔之外，或者同一省份的另一个城市已经提供了天气警报传感器。

### 缺少降雨传感器

该地点位于降雨预报覆盖区域之外，或者在集成启动时降雨预报不可用。重新加载集成以重试。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

### 从 Home Assistant 中移除集成实例

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择集成卡片。
2. 在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择**删除**。
   - 根据集成的不同，条目会列在以下标题之一下方：
     - **设备**
     - **集线器**
     - **服务**
     - **集成条目**
3. 要确认，请选择**删除**。
   - Home Assistant 还会删除该条目的设备和实体。
4. 如果 Home Assistant 要求你重启，请[重启 Home Assistant](/home-assistant/common-tasks/general/restarting/#restarting-home-assistant)。
5. 如果 Home Assistant 询问是否也删除应用凭据，请选择**移除**或**保留**。
   - 如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。
   - 要稍后删除它们，请参阅[删除应用凭据](/home-assistant/integrations/application_credentials/#deleting-application-credentials)。

---
title: Trafikverket Weather Station
ha_release: 0.66
ha_domain: trafikverket_weatherstation
ha_integration_type: service
ha_category:
  - Weather & alerts
ha_iot_class: Cloud Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@gjohansson-ST'
ha_platforms:
  - diagnostics
  - sensor
description: 在 Home Assistant 中集成 Trafikverket WeatherStation 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Trafikverket Weather Station

显示瑞典 [Trafikverket](https://www.trafikverket.se/) 气象站提供的天气信息。

## 潜在用例

- 获取常规天气数据。
- 您住在气象站附近，想了解家中的当前天气状况。
- 为您的汽车加热系统设置自动化。如果上班途中道路结冰，您可能希望汽车加热系统提前启动。

## 前提条件

请点击[这里](https://data.trafikverket.se/home)注册以获取 API 密钥。

## 配置

要将 Trafikverket Weather Station service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=trafikverket_weatherstation)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=trafikverket_weatherstation) 按钮。

- 搜索 **Trafikverket Weather Station** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`API key`**：您在 [Trafikverket 开放数据门户](https://data.trafikverket.se/)上创建的 API 密钥。
- **`Station`**：气象站的名称，与 Trafikverket 交通信息地图上显示的名称完全一致。例如，`Arlanda`。有关如何查找，请参阅[气象站](#weather-stations)。

如果没有气象站与您输入的名称匹配，或者有多个气象站与之匹配，表单会告知您。请在地图上核对名称后重试。

要关注多个气象站，请为每个气象站再次添加该集成。

## 重新配置

您可以在不移除集成的情况下更改 API 密钥或切换到其他气象站。

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择 **Trafikverket Weather Station** 集成。
2. 在气象站条目旁边，选择三个点 [mdi:dots-vertical] 菜单，然后选择 **Reconfigure**。
3. 输入新的 **API key** 或 **Station**，然后选择 **Submit**。

## 该集成提供的实体
- 气温。
- 路面温度。
- 露点
- 降水类型。
- 降水量
- 以度为单位的风向。
- 风速

### 提供但默认未启用的实体

- 相对湿度
- 过去 30 分钟内测得的最大风速
- 测量时间
- 可视距离
- 路面结冰深度
- 路面积雪深度
- 路面积水深度
- 路面水当量深度
- 风测量高度
- 数据修改时间

## 气象站

要查看有效气象站的地图，请打开 [trafikverket 网站](https://www.trafikverket.se/trafikinformation/vag/?map_x=473143.67679&map_y=6622458.53332&map_z=2&map_l=100000001000000)。找到气象站后，按照下图所示复制其名称，并粘贴到 **Station** 字段中。

<p class='img'>
  <img src='/home-assistant/images/screenshots/get_trafikverket_weather_station_example.png' />
</p>

## 数据更新

该集成每 10 分钟轮询一次 Trafikverket API。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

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

如果您不再将此 API 密钥用于其他用途，也可以从 [Trafikverket 开放数据门户](https://data.trafikverket.se/)中将其删除。

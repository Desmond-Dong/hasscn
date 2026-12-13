---
title: Meteo.lt
ha_release: 2025.11
ha_domain: meteo_lt
ha_integration_type: service
ha_category:
  - Forecasts
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@xE1H'
ha_platforms:
  - weather
description: 关于如何在 Home Assistant 中集成立陶宛水文气象服务（Meteo.lt）的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Meteo.lt

**Meteo.lt** 集成 使用来自[立陶宛水文气象服务](https://www.meteo.lt)（<abbr title="Lietuvos hidrometeorologijos tarnyba">LHMT</abbr>）的气象数据，为立陶宛境内的地点提供天气预报。您可以通过用户界面设置一个或多个地点。

该集成提供当前天气状况，以及来自立陶宛全国各地官方气象站的逐小时和每日预报。

## 支持的功能

- 当前天气状况，包括温度、湿度、气压和风力数据
- 未来 24 小时的逐小时天气预报
- 未来 5 天的每日天气预报
- 通过坐标或手动选择气象站
- 支持多个地点

## 前提条件

此集成需要有效的互联网连接，以便从 Meteo.lt <abbr title="Application Programming Interface">API</abbr> 获取天气数据。

## 配置

要将 Meteo.lt service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=meteo_lt)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=meteo_lt) 按钮。

- 搜索 **Meteo.lt** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 天气平台

天气平台提供当前状况和预报，可与天气仪表盘卡片配合使用。

### 当前状况

提供以下当前天气数据：

- **温度**（°C）：当前气温
- **体感温度**（°C）：“体感”温度
- **湿度**（%）：相对湿度
- **气压**（hPa）：大气压力
- **风速**（m/s）：当前风速
- **风向**（度）：以度数表示的风向
- **阵风速度**（m/s）：最大阵风速度
- **云量**（%）：云层覆盖百分比
- **天气状况**：天气状况（如晴、多云或雨）

### 预报

该集成支持两种类型的预报：

- **逐小时预报**：提供未来 24 小时的详细状况，包括温度、降水、风力和云量。
- **每日预报**：提供未来 5 天的预报，由逐小时数据汇总而成，显示每日最高/最低温度和正午状况。

## 数据更新

天气数据每 30 分钟自动从 Meteo.lt <abbr title="Application Programming Interface">API</abbr> 更新一次。

## 已知限制

- 天气数据仅适用于立陶宛境内的地点
- 不提供历史天气数据
- 目前不支持天气预警和警报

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

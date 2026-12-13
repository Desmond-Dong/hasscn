---
title: Green Planet Energy
ha_release: 2026.2
ha_domain: green_planet_energy
ha_integration_type: service
ha_category:
  - Energy prices
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@petschni'
ha_platforms:
  - sensor
description: 将 Green Planet Energy 动态电价集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Green Planet Energy

**Green Planet Energy** 集成 集成提供来自德国可再生能源供应商 [Green Planet Energy](https://green-planet-energy.de/) 的实时电价数据。它获取 15 分钟电价，并提供多种用于能源监控和优化的传感器。使用它可以将您的用电转移到更便宜的时段，充分利用动态电价。

## 前提条件

设置此集成不需要 Green Planet Energy 的账户。但是，如果您是使用动态电价的客户，它将最为有用。设置过程中无需任何凭据。

## 配置

要将 Green Planet Energy service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=green_planet_energy)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=green_planet_energy) 按钮。

- 搜索 **Green Planet Energy** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 支持的功能

### 实体

**Green Planet Energy** 集成提供以下传感器实体。

#### 传感器

- **当前价格**：当前电价（EUR/kWh）。
- **今日最高价格**：当天的最高电价（EUR/kWh）。
- **最高价格时间**：当天最高价格出现的时间戳。
- **白天最低价格（06:00-18:00）**：白天时段的最低电价（EUR/kWh）。
- **白天最低价格时间（06:00-18:00）**：白天最低价格出现的时间戳。
- **夜间最低价格（18:00-06:00）**：夜间时段的最低电价（EUR/kWh）。
- **夜间最低价格时间（18:00-06:00）**：夜间最低价格出现的时间戳。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 示例

### 以图表形式显示即将到来的价格

您可以将 **Get energy prices** 动作与[模板传感器](/home-assistant/integrations/template/)结合使用，创建一个将即将到来的价格数据保存为属性的传感器。这样可以轻松在仪表盘上显示价格图表。

将以下内容添加到您的 `configuration.yaml` 文件中：
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
template:
  - triggers:
      - trigger: time_pattern
        minutes: "/15"
    actions:
      - action: green_planet_energy.get_prices
        data:
          config_entry_id: 1234567890abcdef1234567890abcdef
          hours: 6
        response_variable: result
    sensor:
      - name: "Green Planet Energy next 6 hours"
        state: "{{ result.prices | length }}"
        unit_of_measurement: "slots"
        attributes:
          prices: "{{ result.prices }}"
          hours_requested: "{{ result.hours_requested }}"
```

### 为您的洗碗机找到最便宜的时间

您的洗碗机需要运行 3.5 小时。此示例展示如何创建传感器，以显示夜间最便宜的 3.5 小时时段何时出现。

将以下内容添加到您的 `configuration.yaml` 文件中：
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
template:
  - triggers:
      - trigger: time_pattern
        hours: "*"
    actions:
      - action: green_planet_energy.get_cheapest_duration
        data:
          duration: 3.5
          time_range: night
        response_variable: cheapest
    sensor:
      - name: "Cheapest 3.5-hour start time"
        state: "{{ cheapest.start_time }}"
        device_class: timestamp
        attributes:
          average_price: "{{ cheapest.average_price }}"
          hours_until_start: "{{ cheapest.hours_until_start }}"
          duration: "{{ cheapest.duration }}"
          time_range: "{{ cheapest.time_range }}"

      - name: "Cheapest 3.5-hour time until start"
        state: "{{ cheapest.hours_until_start }}"
        unit_of_measurement: "h"
        state_class: measurement

      - name: "Cheapest 3.5-hour average price"
        state: "{{ cheapest.average_price }}"
        unit_of_measurement: "€/kWh"
        state_class: measurement
```

这将创建三个传感器：

- `sensor.cheapest_3_5_hour_start_time`：显示何时启动洗碗机。
- `sensor.cheapest_3_5_hour_time_until_start`：显示距离该时刻还有多少小时。
- `sensor.cheapest_3_5_hour_average_price`：显示该时段的平均价格。

## 数据更新

该集成每小时轮询一次 Green Planet Energy 以获取价格。

## 已知限制

价格仅发布今天和明天的数据。如果您请求的时长超过此范围，没有数据的时段将从 **Get energy prices** 响应中省略，而不是返回为零。

## 移除集成

此集成遵循标准的集成移除流程。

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

## 免责声明

此集成是一个第三方社区项目，与 Green Planet Energy eG 无关联，也未获得其认可。

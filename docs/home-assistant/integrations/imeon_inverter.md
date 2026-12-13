---
title: Imeon Inverter
ha_release: 2025.5
ha_domain: imeon_inverter
related:
  - url: https://imeon-energy.com/
  - title: Imeon Energy website
ha_integration_type: device
ha_category:
  - Solar & batteries
ha_iot_class: Local Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@Imeon-Energy'
ha_platforms:
  - select
  - sensor
description: 关于在 Home Assistant 中使用 Imeon Inverter 集成连接 Imeon 逆变器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Imeon Inverter

**Imeon Inverter** 集成 将在 Home Assistant 中轮询 [Imeon](https://imeon-energy.com/) 太阳能逆变器。

## 先决条件

- Imeon 逆变器必须连接到本地网络。
- [OS One](https://imeon-energy.com/os-one/) 版本必须为 **1.8.1.4** 或更高。
- 必须在 Imeon 逆变器的 OS One 面板上激活 *ModuleAPI* 应用程序。
   - 为此，请连接到 **OS One** > **Applications**，将鼠标悬停在 *ModuleAPI* 上，然后选择 **Activate**。

## 配置

要将 Imeon Inverter device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=imeon_inverter)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=imeon_inverter) 按钮。

- 搜索 **Imeon Inverter** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`主机`**：逆变器的主机名或 IP 地址。当 Home Assistant 在网络中发现该逆变器时，不会显示此字段。
- **`用户名`**：你的 OS One 账户的用户名。
- **`密码`**：你的 OS One 账户的密码。

## 支持的功能

本文档概述了 Imeon Inverter 集成中可用的传感器，并详细说明其功能、单位和用途。

### 电池传感器

| 传感器键         | 描述                                      | 单位 |
| ------------------ | ------------------------------------------------ | ---- |
| `battery_power`    | 电池当前使用或提供的功率。 | W    |
| `battery_soc`      | 电池的荷电状态。                  | %    |
| `battery_status`   | 电池的当前状态。                   | —    |
| `battery_stored`   | 电池中存储的功率。                     | W    |
| `battery_consumed` | 从电池消耗的功率。                 | W    |

### 电网传感器

| 传感器键        | 描述                   | 单位 |
| ----------------- | ----------------------------- | ---- |
| `grid_current_l1` | 电网线路 1 上的电流。       | A    |
| `grid_current_l2` | 电网线路 2 上的电流。       | A    |
| `grid_current_l3` | 电网线路 3 上的电流。       | A    |
| `grid_frequency`  | 电网供电频率。 | Hz   |
| `grid_voltage_l1` | 电网线路 1 上的电压。       | V    |
| `grid_voltage_l2` | 电网线路 2 上的电压。       | V    |
| `grid_voltage_l3` | 电网线路 3 上的电压。       | V    |

### 交流输入传感器

| 传感器键          | 描述            | 单位 |
| ------------------- | ---------------------- | ---- |
| `input_power_l1`    | 线路 1 的输入功率。 | W    |
| `input_power_l2`    | 线路 2 的输入功率。 | W    |
| `input_power_l3`    | 线路 3 的输入功率。 | W    |
| `input_power_total` | 总输入功率。     | W    |

### 逆变器设置传感器

| 传感器键                        | 描述                           | 单位 |
| --------------------------------- | ------------------------------------- | ---- |
| `inverter_charging_current_limit` | 逆变器的充电电流限制。   | A    |
| `inverter_injection_power_limit`  | 逆变器的注入功率限制。    | W    |
| `manager_inverter_state`          | 逆变器的当前状态（枚举）。 | —    |

### 逆变器设置选择

| 选择键              | 描述                                   | 单位 |
| ----------------------- | --------------------------------------------- | ---- |
| `manager_inverter_mode` | 查看或更改逆变器运行模式。   | —    |

### 电表传感器

| 传感器键    | 描述                      | 单位 |
| ------------- | -------------------------------- | ---- |
| `meter_power` | 电表当前测得的功率。 | W    |

### 交流输出传感器

| 传感器键           | 描述               | 单位 |
| -------------------- | ------------------------- | ---- |
| `output_current_l1`  | 线路 1 的输出电流。 | A    |
| `output_current_l2`  | 线路 2 的输出电流。 | A    |
| `output_current_l3`  | 线路 3 的输出电流。 | A    |
| `output_frequency`   | 输出频率。  | Hz   |
| `output_power_l1`    | 线路 1 的输出功率。   | W    |
| `output_power_l2`    | 线路 2 的输出功率。   | W    |
| `output_power_l3`    | 线路 3 的输出功率。   | W    |
| `output_power_total` | 总输出功率。       | W    |
| `output_voltage_l1`  | 线路 1 的输出电压。 | V    |
| `output_voltage_l2`  | 线路 2 的输出电压。 | V    |
| `output_voltage_l3`  | 线路 3 的输出电压。 | V    |

### 太阳能板传感器

| 传感器键       | 描述                     | 单位 |
| ---------------- | ------------------------------- | ---- |
| `pv_consumed`    | 本地消耗的光伏功率。 | W    |
| `pv_injected`    | 注入电网的光伏功率。 | W    |
| `pv_power_1`     | 光伏组串 1 的功率。         | W    |
| `pv_power_2`     | 光伏组串 2 的功率。         | W    |
| `pv_power_total` | 光伏总发电功率。      | W    |

### 温度传感器

| 传感器键                   | 描述                        | 单位 |
| ---------------------------- | ---------------------------------- | ---- |
| `temp_air_temperature`       | 环境空气温度。           | °C   |
| `temp_component_temperature` | 逆变器组件温度。 | °C   |

### 监控传感器（过去 24 小时）

| 传感器键                    | 描述                  | 单位 |
| ----------------------------- | ---------------------------- | ---- |
| `monitoring_self_produced`    | 自发自用功率。         | W    |
| `monitoring_self_consumption` | 自用率百分比。 | %    |
| `monitoring_self_sufficiency` | 自给自足率百分比。 | %    |

### 监控传感器（即时分钟数据）

| 传感器键                               | 描述                  | 单位 |
| ---------------------------------------- | ---------------------------- | ---- |
| `monitoring_minute_building_consumption` | 建筑用电功率。  | W    |
| `monitoring_minute_grid_consumption`     | 电网用电功率。      | W    |
| `monitoring_minute_grid_injection`       | 注入电网的功率。      | W    |
| `monitoring_minute_grid_power_flow`      | 与电网之间的净功率流。 | W    |
| `monitoring_minute_solar_production`     | 太阳能发电功率。      | W    |

### 时间线传感器

| 传感器键          | 描述              | 单位 |
| ------------------- | ------------------------ | ---- |
| `timeline_type_msg` | 当前时间线状态。 | —    |

### 每日电能计数器（为 Home Assistant 能源面板而设）

| 传感器键                    | 描述                         | 单位 |
| ----------------------------- | ----------------------------------- | ---- |
| `energy_pv`                   | 今日光伏发电量。        | Wh   |
| `energy_grid_injected`        | 今日注入电网的电量。      | Wh   |
| `energy_grid_consumed`        | 今日从电网消耗的电量。    | Wh   |
| `energy_building_consumption` | 今日建筑用电量。  | Wh   |
| `energy_battery_stored`       | 今日电池存储的电量。     | Wh   |
| `energy_battery_consumed`     | 今日从电池消耗的电量。 | Wh   |

### 预测

| 传感器键                      | 描述                                             | 单位 |
| ------------------------------- | ------------------------------------------------------- | ---- |
| `forecast_cons_remaining_today` | 今日剩余用电量预测。 | Wh   |
| `forecast_prod_remaining_today` | 今日剩余发电量预测。  | Wh   |

## 数据更新

该集成每 60 秒轮询逆变器一次。

## 故障排除

### 我的域名是什么？

域名是 Home Assistant 为你的逆变器指定的内部名称。它基于你最初为设备指定的名称，但经过格式化以避免内部问题。

- 例如，名称 `Imeon Inverter number 57` 会生成域名 `imeon_inverter_number_57`。
- 如果仍然找不到域名，请检查设备下实体的内部名称。每个变量的名称为 `DOMAIN_variable-name`，例如 `neo_110_inverter_software_version` 表明域名为 `neo_110`。

## 移除集成

此集成遵循标准集成移除流程。无需额外步骤。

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

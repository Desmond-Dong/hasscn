---
title: Powerfox Cloud
ha_release: 2025.1
ha_domain: powerfox
ha_integration_type: hub
ha_category:
  - Meters & monitoring
  - Meters & leak detection
ha_iot_class: Cloud Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@klaasnicolaas'
ha_platforms:
  - diagnostics
  - sensor
description: 在 Home Assistant 中集成 Powerfox Cloud 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Powerfox Cloud

**Powerfox Cloud** 集成 集成允许您通过其云 API 获取数据，从而在 Home Assistant 中收集 [Poweropti](https://shop.powerfox.energy/collections/frontpage) 设备的数据。

[Powerfox](https://www.powerfox.energy/) 是一家德国公司，提供用于读取电、水、燃气和热量的智能电表（Poweropti）。他们拥有自己的云平台，您可以在该平台上监控设备的使用情况，并深入了解您的能源消耗。

Powerfox FLOW 设备通过每日/每小时报告端点提供其测量数据，而其他设备则提供实时数据。

:::note
如果您拥有 **PA 201901**、**PA 201902** 或 **PB 202001**（poweropti+），并且希望在不依赖云端的情况下本地轮询您的设备，请参阅 [Powerfox Local](/home-assistant/integrations/powerfox_local) 集成。
:::

## 配置

要将 Powerfox Cloud hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=powerfox)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=powerfox) 按钮。

- 搜索 **Powerfox Cloud** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

### 配置参数

- **`Email`**：您的 Powerfox 账户的电子邮箱地址。
- **`Password`**：您的 Powerfox 账户的密码。

## Poweropti 设备

目前并非所有 Poweropti 设备都受支持。请查看下面的列表，确认您的设备是否适用于此集成。如果您的设备尚不受支持，请创建[功能请求](/home-assistant/help/)。

| 设备                  | 类型        | 是否支持   |
| --------------------- | ----------- | ---------- |
| PA 201901 / PA 201902 | 电表        | 是         |
| PB 202001             | 电表        | 是         |
| WA 201902             | 水表        | 是         |
| Powerfox FLOW         | 燃气表      | 是（报告） |
| HA 201902             | 热量表      | 是         |

## 数据更新

该集成每 10 秒轮询一次 Powerfox 云端。电表、热量表和水表返回实时快照。Powerfox FLOW 依赖于每小时/每日报告端点。协调器仍然每 10 秒轮询一次，但数值会在 Powerfox 发布新的报告数据块时刷新。

## 动作

此集成不提供额外的动作。

## 示例

### 在用电量激增时收到提醒

使用此自动化来关注您的用电量突然出现的峰值。当 Powerfox 传感器报告的功率超过 4 kW 并持续两分钟时，Home Assistant 会发送通知，以便您快速做出反应（例如关闭大功率负载）。

<details>
<summary>YAML 自动化示例</summary>

```yaml
alias: "Powerfox high usage alert"
description: "Notify me when the Powerfox meter reports sustained high power draw."
triggers:
  - trigger: numeric_state
    entity_id: sensor.poweropti_power
    above: 4000
    for:
      minutes: 2
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      title: "High consumption detected"
      message: "Powerfox currently reports {{ states('sensor.poweropti_power') }} W."
```

</details>

请替换阈值数值，并将 `notify` 目标替换为您安装中实际存在的实体。

## 支持的功能

Powerfox 平台主要提供传感器，您可以在[能源仪表盘](https://www.home-assistant.io/energy)中使用它们。

### 电表

它将创建以下传感器：

- **Power (W)**：测得的有功功率。
- **Energy usage (kWh)**：自安装以来使用的能量。
- **Energy usage - low tariff (kWh)**：低费率下的能量使用量。
- **Energy usage - high tariff (kWh)**：高费率下的能量使用量。
- **Energy returned (kWh)**：回馈到电网的能量。

:::note
只有当您的 Poweropti 设备支持时，能量费率传感器才可用。
:::

### 水表

它将创建以下传感器：

- **Cold water (m³)**：冷水使用量。
- **Warm water (m³)**：热水使用量。

### 热量表

它将创建以下传感器：

- **Total energy (kWh)**：已使用的能量。
- **Delta energy (kWh)**：自上次更新以来使用的能量。
- **Total volume (m³)**：已使用的水量。
- **Delta volume (m³)**：自上次更新以来使用的水量。

### Powerfox FLOW 燃气表

FLOW 数据通过 Powerfox 报告端点公开，并提供每日/每小时汇总数据。该集成会创建：

- **Gas consumption today (m³)**：今日消耗的燃气量。
- **Gas consumption energy today (kWh)**：今日消耗的燃气能量。
- **Current gas consumption (m³)**：当前燃气消耗速率。
- **Current gas consumption energy (kWh)**：当前燃气能量消耗速率。
- **Gas cost today (€)**：今日燃气总费用（需要在 Powerfox 应用中设置费率）。
- **Minimum consumption today (m³)**：截至今日观察到的最低每小时消耗量。
- **Maximum consumption today (m³)**：截至今日观察到的最高每小时消耗量。
- **Average consumption today (m³)**：截至今日观察到的平均每小时消耗量。
- **Minimum consumption energy today (kWh)**：截至今日观察到的最低每小时能量消耗量。
- **Maximum consumption energy today (kWh)**：截至今日观察到的最高每小时能量消耗量。
- **Average consumption energy today (kWh)**：截至今日观察到的平均每小时能量消耗量。
- **Maximum gas cost today (€)**：截至今日观察到的最高每小时燃气费用。

基于能量的变体在实体注册表中[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。如果您在 Powerfox 中配置了燃气到 kWh 的转换，请启用它们。

## 故障排除

<details>
<summary>费用传感器始终为零</summary>

只有在 Powerfox 应用中配置了费率时，Powerfox 才会发布货币字段。请在 Powerfox 应用中设置费率，然后等待下一次报告；一旦 API 公开这些字段，Home Assistant 传感器就会填充数据。

</details>

## 移除集成

此集成遵循标准的集成移除流程，无需执行额外步骤。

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

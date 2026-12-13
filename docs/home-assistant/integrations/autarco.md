---
title: Autarco
ha_release: 2024.8
ha_domain: autarco
ha_integration_type: hub
ha_category:
  - Solar & batteries
ha_iot_class: Cloud Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@klaasnicolaas'
ha_platforms:
  - diagnostics
  - sensor
description: 关于如何在 Home Assistant 中集成 Autarco 太阳能系统的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Autarco

**Autarco** 集成 允许您从 [Autarco](https://www.autarco.com) 的云端 API 收集数据，并在 Home Assistant 中使用。

Autarco 是一家荷兰公司，提供太阳能电池板、逆变器和电池。他们拥有自己的云平台，您可以在其中监控系统的运行情况。

## 配置

要将 Autarco hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=autarco)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=autarco) 按钮。

- 搜索 **Autarco** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

### 配置参数

- **`Email`**：您的 Autarco 账户的电子邮箱地址。
- **`Password`**：您的 Autarco 账户的密码。

## 数据更新

该集成将每 5 分钟轮询一次 Autarco 来更新其信息。这确保了 Home Assistant 中的数据是最新的。

## 动作

此集成不提供额外的动作。

## 支持的功能

Autarco 平台主要提供传感器，您可以在[能量仪表盘](https://www.home-assistant.io/energy)中使用它们。

### 太阳能

了解您的站点产生多少太阳能。

- 功率产出（W）
- 今日能量产出（kWh）
- 本月能量产出（kWh）
- 总能量产出（kWh）

### 逆变器

了解逆变器产生多少能量。该集成会为与您账户关联的每台逆变器创建一个设备。

- 交流输出功率（W）
- 交流输出总能量（kWh）

### 电池

如果您的系统连接了电池，您可以监控电池状态，并查看它充放电的能量。

- 功率流向（W）- 正值表示充电，负值表示放电
- 荷电状态（%）
- 今日放电能量（kWh）
- 本月放电能量（kWh）
- 总放电能量（kWh）
- 今日充电能量（kWh）
- 本月充电能量（kWh）
- 总充电能量（kWh）

## 示例

### 自动化：太阳能产量高时执行操作

此示例在太阳能功率产出持续高于 2 kW 两分钟时发送通知。

```yaml
alias: "Autarco high solar production"
triggers:
  - trigger: numeric_state
    entity_id: sensor.autarco_power_production
    above: 2000
    for:
      minutes: 2
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: "Autarco solar production has remained above 2 kW for two minutes."
```

### 自动化：电池电量低时执行操作

此示例在电池荷电状态低于 20% 时发送通知。

```yaml
alias: "Autarco low battery charge"
triggers:
  - trigger: numeric_state
    entity_id: sensor.autarco_battery_state_of_charge
    below: 20
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: "The Autarco battery state of charge is below 20%."
```

## 已知限制

该集成不显示有关您的自给自足率或 CO2 节省量的数据。

## 故障排除

此集成没有常见的已知问题。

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

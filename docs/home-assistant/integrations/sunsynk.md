---
title: Sunsynk
ha_release: 2026.10
ha_domain: sunsynk
ha_integration_type: hub
ha_category:
  - Solar & batteries
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@jamesridgway'
ha_platforms:
  - sensor
description: 如何在 Home Assistant 中集成 Sunsynk 逆变器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Sunsynk

**Sunsynk** 集成 集成从 [Sunsynk](https://www.sunsynk.org) 云获取数据并显示在 Home Assistant 中。

Sunsynk 生产混合太阳能逆变器和电池。逆变器将其数据发送到 Sunsynk 云。您可以在 Sunsynk Connect 应用程序和 [Sunsynk Connect](https://sunsynk.net) 网站上查看这些数据。本集成读取的是相同的数据。

## 前提条件

- 一台通过 Wi-Fi 或以太网数据记录器连接到 Sunsynk 云的 Sunsynk 逆变器。
- 一个 Sunsynk Connect 账户。请使用与 Sunsynk Connect 应用程序中相同的电子邮件地址和密码。

Home Assistant 可以在您的网络上找到 Sunsynk 数据记录器。该数据记录器的主机名为 `e-linter`。找到后，Home Assistant 会显示一张 **Sunsynk** 发现卡片。选择 **添加** 并输入您的账户信息。您也可以手动添加该集成。

## 配置

要将 Sunsynk hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sunsynk)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sunsynk) 按钮。

- 搜索 **Sunsynk** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Username`**：您的 Sunsynk Connect 账户的电子邮件地址。
- **`Password`**：您的 Sunsynk Connect 账户的密码。

该集成会添加账户中的所有逆变器。每台逆变器都是 Home Assistant 中的一个设备，名称为 **Inverter** 加上序列号，或您在 Sunsynk Connect 中设置的别名。电池是第二个设备，与其逆变器关联，名称为 **Battery** 加上逆变器的序列号。如果您不想要某台逆变器，可以禁用该设备。

## 支持的设备

该集成支持所有向 Sunsynk 云发送数据的 Sunsynk 逆变器。

## 支持的功能

该集成为每台逆变器创建以下传感器。这些传感器为只读。

### 太阳能

- **Solar power**（W）：太阳能电池板当前产生的功率。
- **Solar energy today**（kWh）：太阳能电池板今天产生的电能。
- **Solar energy total**（kWh）：太阳能电池板自安装以来产生的总电能。

### 电网

- **Grid power**（W）：当前在电网与逆变器之间流动的功率。符号与 Sunsynk Connect 应用程序中相同。
- **Grid import today**（kWh）：今天从电网获取的电能。
- **Grid import total**（kWh）：自安装以来从电网获取的总电能。
- **Grid export today**（kWh）：今天输送到电网的电能。
- **Grid export total**（kWh）：自安装以来输送到电网的总电能。
- **Grid frequency**（Hz）：电网频率。此传感器[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

### 电池

电池在 Home Assistant 中是一个独立的设备，与其逆变器关联。仅当逆变器报告已连接电池时，集成才会创建它。如果您之后添加了电池，请重新加载该集成。Sunsynk 云为逆变器的所有电池组报告一组数值。

- **Power**（W）：当前在电池与逆变器之间流动的功率。符号与 Sunsynk Connect 应用程序中相同。
- **State of charge**（%）：电池的电量水平。
- **Charge today**（kWh）：今天充入电池的电能。
- **Charge total**（kWh）：自安装以来充入电池的总电能。
- **Discharge today**（kWh）：今天从电池放出的电能。
- **Discharge total**（kWh）：自安装以来从电池放出的总电能。
- **Voltage**（V）、**Current**（A）和 **Temperature**（°C）：这些传感器默认禁用。

### 负载

- **Load power**（W）：您的家庭当前使用的功率。
- **Load energy today**（kWh）：您的家庭今天使用的电能。
- **Load energy total**（kWh）：您的家庭自安装以来使用的总电能。

## 数据更新

该集成每 5 分钟轮询一次 Sunsynk 云。每台逆变器独立轮询。如果某台逆变器的云没有响应，则只有该逆变器的实体会变为不可用。

逆变器每 5 分钟向云发送一次新数据，因此更短的轮询间隔不会获得更新的数据。要立即读取某台逆变器的数据，请对其中的一个实体使用 `homeassistant.update_entity` 动作。

## 动作

此集成不提供额外的动作。

## Sunsynk 自动化示例

此集成的传感器在能源仪表盘和自动化中非常有用。
以下是一些入门示例。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 能源仪表盘

在[能源仪表盘](/home-assistant/docs/energy/)中使用这些传感器：

| 能源仪表盘设置                   | 传感器                   |
| -------------------------------- | ----------------------- |
| 电网消耗                         | Grid import total       |
| 回馈电网                         | Grid export total       |
| 太阳能产量                       | Solar energy total      |
| 充入电池的电能                   | Battery: Charge total    |
| 从电池放出的电能                 | Battery: Discharge total |

### 自动化：电池电量低时通知

当电池电量低于 20% 时发送通知。

- **触发器**：数值状态越过阈值
  - **实体**：Battery 1234567890 state of charge
  - **低于**：`20`
- **动作**：发送通知

<details>
<summary>电池电量低通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when the battery is low"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.battery_1234567890_state_of_charge
      below: 20
  actions:
    - action: notify.notify
      data:
        message: "The battery is at {{ states('sensor.battery_1234567890_state_of_charge') }}%."
```

</details>

</details>

### 自动化：利用多余太阳能

当太阳能电池板产生超过 3 kW 的功率持续 10 分钟时，打开热水器。当太阳能功率降至 1 kW 以下时，再次关闭它。

- **触发器**：数值状态：Solar power 高于 3000 持续 10 分钟
- **动作**：打开热水器开关

<details>
<summary>利用多余太阳能的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Use excess solar power"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.inverter_1234567890_solar_power
      above: 3000
      for:
        minutes: 10
      id: "on"
    - trigger: numeric_state
      entity_id: sensor.inverter_1234567890_solar_power
      below: 1000
      for:
        minutes: 10
      id: "off"
  actions:
    - action: "switch.turn_{{ trigger.id }}"
      target:
        entity_id: switch.water_heater
```

</details>

</details>

## 已知限制

- 该集成仅读取数据。它无法更改逆变器上的设置。
- 数据来自 Sunsynk 云。如果逆变器失去互联网连接，数据将不会更新。
- Sunsynk 限制了 API 请求的数量。请勿在其他频繁轮询 API 的工具中使用同一账户。

## 故障排除

### 集成无法连接

请确保 Home Assistant 具有互联网连接，并且 [Sunsynk Connect](https://sunsynk.net) 处于在线状态。

### 密码不再有效

如果您更改了 Sunsynk Connect 账户的密码，集成将无法登录，其实体会变为不可用。请移除该集成，然后使用新密码重新添加。

### 数值与 Sunsynk Connect 应用程序不一致

集成和应用程序从云读取相同的数据。由于集成每 5 分钟轮询一次，可能会存在细微差异。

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

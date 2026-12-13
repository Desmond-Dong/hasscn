---
title: Fresh-r
ha_release: 2026.4
ha_domain: freshr
ha_integration_type: hub
ha_category:
  - Fans & ventilation
  - Air quality
ha_iot_class: Cloud Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@SierraNL'
ha_platforms:
  - diagnostics
  - sensor
description: 如何在 Home Assistant 中集成 Fresh-r 通风解决方案的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Fresh-r

**Fresh-r** 集成 集成连接到 [fresh-r.me](https://www.fresh-r.me/) 云端仪表盘，让您可以监控与您的账户关联的所有 Fresh-r 通风设备。它会轮询 Fresh-r 云端以保持数据最新。您可以用它来关注室内空气质量和通风性能，或在 CO2 或湿度水平需要关注时触发自动化。

## 支持的设备

支持以下 Fresh-r 设备：

- **Fresh-r**：主热回收通风机组。
- **Forward**：一种将空气输送至主热回收通风机组的 Fresh-r 通风机组。
- **Monitor**：独立的室内空气质量监测仪。

## 前提条件

- 在 [fresh-r.me](https://www.fresh-r.me/) 上拥有 Fresh-r 账户。
- 至少有一台 Fresh-r 通风机组已连接到您的 Fresh-r 账户。

## 配置

要将 Fresh-r hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=freshr)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=freshr) 按钮。

- 搜索 **Fresh-r** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Username`**：您用于登录 Fresh-r 账户的电子邮件地址。
- **`Password`**：您的 Fresh-r 账户密码。

## 支持的功能

### 传感器

该集成提供以下传感器：

- **Inside temperature（室内温度）**
  - **描述**：离开通风机组的空气温度，单位为 °C。
  - **适用于**：Fresh-r、Forward

- **Outside temperature（室外温度）**
  - **描述**：进入的新鲜空气温度，单位为 °C。
  - **适用于**：Fresh-r、Forward

- **CO2**
  - **描述**：室内空气的 CO2 浓度，单位为 ppm。
  - **适用于**：所有设备

- **Humidity（湿度）**
  - **描述**：室内空气的相对湿度，单位为 %。
  - **适用于**：所有设备

- **Air flow rate（空气流量）**
  - **描述**：通过通风机组的空气流量，单位为 m³/h。
  - **适用于**：Fresh-r、Forward

- **Dew point（露点）**
  - **描述**：室内空气的露点温度，单位为 °C。
  - **适用于**：所有设备
  - **备注**：[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

- **Temperature（温度）**
  - **描述**：室内温度，单位为 °C。
  - **适用于**：Forward、Monitor

## 示例

### 自动化：室内 CO₂ 过高时收到通知

此示例在 Fresh-r CO₂ 传感器超过 1000 ppm 时发送通知。

```yaml
alias: "Fresh-r high CO2 notification"
triggers:
  - trigger: numeric_state
    entity_id: sensor.freshr_co2
    above: 1000
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: "Fresh-r reports an indoor CO2 level above 1000 ppm."
```

### 自动化：室内湿度过高时收到通知

此示例在 Fresh-r 湿度传感器超过 70% 时发送通知。

```yaml
alias: "Fresh-r high humidity notification"
triggers:
  - trigger: numeric_state
    entity_id: sensor.freshr_humidity
    above: 70
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: "Fresh-r reports indoor humidity above 70%."
```

### 跟踪通风性能

使用 **Air flow rate（空气流量）** 传感器来验证您的通风机组是否输送了预期量的新鲜空气。流量突然下降可能表示滤网脏污或管道堵塞。

## 数据更新

**Fresh-r** 集成每 10 分钟从 Fresh-r 云端轮询轮询一次传感器读数。已连接设备的列表每小时刷新一次。

## 已知限制

- 该集成为只读。无法从 Home Assistant 控制通风机组，例如更改风扇速度或运行模式。
- 部分 Fresh-r 系统包含空气质量传感器，该集成尚不支持。
- 由于数据每 10 分钟轮询轮询一次，传感器值可能略滞后于实时读数。
- 该集成依赖 Fresh-r 云端服务。如果服务不可用，数据将不会更新，直到连接恢复。

## 故障排除

### 身份验证失败

如果集成显示身份验证错误，请确保用户名（电子邮件地址）和密码与您登录 [fresh-r.me](https://www.fresh-r.me/) 时使用的凭据一致。如果您最近更改了密码，Home Assistant 会提示您重新进行身份验证。选择该通知即可重新输入更新后的凭据，无需移除并重新添加集成。

### 无法连接到 Fresh-r

如果集成无法连接或传感器值停止更新，请检查您的 Home Assistant 实例是否可以访问互联网。您可以在同一网络中的浏览器中验证 [fresh-r.me](https://www.fresh-r.me/) 是否可访问。如果 Fresh-r 云端服务暂时不可用，服务恢复后集成将自动恢复更新。

### 设置后未出现设备

如果集成已成功设置，但 Home Assistant 中没有出现设备或传感器，请在设置集成之前确保至少有一台 Fresh-r 通风机组已连接并在您的 [fresh-r.me](https://www.fresh-r.me/) 仪表盘中可见。添加到或从您的 Fresh-r 账户中移除的设备会在一小时内自动被识别。

## 移除集成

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

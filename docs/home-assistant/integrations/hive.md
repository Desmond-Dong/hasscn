---
title: Hive
ha_release: 0.59
ha_domain: hive
ha_integration_type: hub
ha_category:
  - Thermostats & heating
  - Bulbs & lamps
  - Plugs & switches
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@Rendili'
  - '@KJonline'
ha_platforms:
  - binary_sensor
  - climate
  - light
  - sensor
  - switch
  - water_heater
description: 将 Hive 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Hive

Home Assistant 的 **Hive** 集成允许您与 [hivehome.com](https://www.hivehome.com) 提供的受支持设备和服务进行交互。

此 Hive 集成使用您在 [Hive 网站](https://sso.hivehome.com)上使用的相同用户名和密码，在 Home Assistant 中进行配置。必须启用 2FA 身份验证才能使用此集成。配置完成后，Home Assistant 将检测并添加所有 Hive 设备，包括对多区域供暖的支持。

:::note
所使用的凭据必须是 Hive 账户所有者的凭据。共享账户或次要用户无法与此集成一起使用。
:::

## 配置

要将 Hive hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=hive)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=hive) 按钮。

- 搜索 **Hive** 并选择它。
- 按照屏幕上的说明完成设置。

</details>



## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 平台

### 二进制传感器

`hive` 二进制传感器集成将您的 Hive 传感器集成到 Home Assistant 中。

该平台支持以下 Hive 设备和传感器：

- 设备
  - Hive 门窗传感器
  - Hive 运动传感器
- 传感器
  - Hive Hub 在线状态
  - Hive Hub 360 玻璃破碎
  - Hive Hub 360 狗吠
  - Hive Hub 360 烟雾 CO2

### 温控

`hive` 温控平台将您的 Hive 温控器和 Hive 散热器阀门集成到 Home Assistant 中，支持设置**模式**和设置**目标温度**。

可以通过使用**Boost**（升压）预设来为 Hive 供暖设置短暂升压，这将以比当前温度高 0.5 度的温度开启升压功能 30 分钟。

该平台支持以下 Hive 产品：

- Hive Active Heating
- Hive Multi-zone
- Hive Radiator Valve

### 灯光

`hive` 灯光平台将您的 Hive 灯具集成到 Home Assistant 中，根据灯具型号支持控制各种设置。

该平台支持以下 Hive 产品：

- Hive Active Light Dimmable
- Hive Active Light Cool to Warm White
- Hive Active Light Color Changing

### 传感器

`hive` 传感器集成将 Hive 数据作为传感器呈现。

该平台呈现以下传感器：

- 受支持产品的电池电量
- 受支持产品的升压状态
- 受支持产品的模式
- 受支持产品的状态
- 受支持产品的当前温度
- 受支持产品的目标温度

### 开关

`hive` 开关平台将您的 Hive 插座集成到 Home Assistant 中，支持控制您的设备。

该平台支持以下 Hive 产品：

- Hive Active Plug
- Hive Heat on Demand

### 热水器

`hive` 热水器平台将您的 Hive 热水集成到 Home Assistant 中，支持设置**模式**。

该平台支持以下 Hive 产品：

- Hot Water Control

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

:::note
移除集成还会将此 Home Assistant 实例从您的 Hive 账户中注销。如果您再次设置该集成，则需要在配置过程中注册一个新设备。
:::

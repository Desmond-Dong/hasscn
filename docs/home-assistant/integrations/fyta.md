---
title: FYTA
ha_release: 2024.4
ha_domain: fyta
ha_integration_type: hub
ha_category:
  - Garden & plants
ha_iot_class: Cloud Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@dontinelli'
ha_platforms:
  - binary_sensor
  - diagnostics
  - image
  - sensor
description: 如何在 Home Assistant 中集成 FYTA 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# FYTA

**FYTA** 集成 使用 [FYTA](https://www.fyta.de) 的开放 API 获取您的植物传感器数据，并将其集成到 Home Assistant 中。

## 支持的设备

该集成应适用于任何 [FYTA 传感器](https://fyta.de/en/pages/fyta-system)。

## 前提条件

要使该集成正常工作，您需要一个 [FYTA 传感器](https://fyta.de/en/pages/fyta-system) 和一个 FYTA 账户。

## 配置

要将 FYTA hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=fyta)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=fyta) 按钮。

- 搜索 **FYTA** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

要设置该集成，您需要以下信息：

- **`Email`**：用于访问 FYTA 账户的电子邮箱地址。
- **`Password`**：用于访问 FYTA 账户的密码。

## 配置

该集成没有其他配置选项。

## 支持的功能

### 二进制传感器

目前每株植物提供以下二进制传感器：

- 电池电量低
- 光照通知
- 养分通知
- 温度通知
- 水分通知
- 可食用植物
- 已换盆
- 传感器有可用更新

### 图像

会添加一个图像实体（entity），包含通用植物图片和用户图片。您可以在仪表盘中使用它们。

### 传感器

目前每株植物提供以下传感器：

| name                  | 单位   | 描述   |
|-----------------------|--------|:-------------------------------------------|
| scientific_name       |        | 植物的学名               |
| plant_status          |        | FYTA 状态（参见下方量表）              |
| temperature_status    |        | FYTA 状态（参见下方量表）              |
| light_status          |        | FYTA 状态（参见下方量表）              |
| moisture_status       |        | FYTA 状态（参见下方量表）              |
| nutrients_status      |        | FYTA 状态（参见下方量表）              |
| salinity_status       |        | FYTA 状态（参见下方量表）              |
| temperature           | °C     | 传感器测量的温度             |
| last_update           | 日期   | 传感器上次向 FYTA hub 发送更新的日期 |
| light                 | μmol/h | 传感器测量的光照（每小时光合有效辐射 PAR）|
| moisture              | %      | 传感器测量的湿度                |
| salinity              | mS/cm  | 传感器测量的盐度（以电导率测量）|
| fertilise_last        | 日期   | 植物上次施肥的日期   |
| fertilise_next        | 日期   | 植物下次应施肥的日期       |
| battery_level         | %      | 传感器的电池电量                |

植物状态可能是以下状态之一：

- 植物已删除
- 植物状态良好
- 植物状态不佳
- 植物无传感器

对于植物测量数据，采用以下状态量表：

- 无数据
- 过低
- 偏低
- 完美
- 偏高
- 过高

对于测量传感器（光照、湿度、盐度和温度），定义植物可接受范围和良好范围的最大值/最小值会作为传感器的额外属性保存。例如：低于 10 则太冷，这可能是最低可接受值。15 可能是良好范围的下限。15 到 30 之间为完美。30 是良好范围的上限，35 是最高可接受值。高于 35 则太热。这些值可用于自动化或在仪表盘上进行可视化。

## 数据更新

该集成每 4 分钟从设备获取一次数据。

## 动作

该集成不提供其他动作。

## 已知限制

该集成提供植物 API 公开的数据。目前尚无法以当前每日光照积分（DLI）的形式提供光照测量（目前仅提供 PAR 值）。

要通过 API 访问您的植物数据，您需要一个 [FYTA hub](https://fyta.de/collections/all/products/single-hub)，将 Beam 传感器的数据上传到 FYTA 服务器。或者，移动应用也可以作为网关，将 Beam 的数据上传到服务器。不支持与 FYTA Beam 的直接连接（因为 Beam 仅提供原始数据，需要在 FYTA 服务器上进行处理）。

## 移除集成

此集成适用移除集成的一般流程：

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

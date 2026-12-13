---
title: Actron Air
ha_release: 2025.11
ha_domain: actron_air
ha_integration_type: hub
ha_category:
  - Heat pumps & air conditioning
ha_iot_class: Cloud Push
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@kclif9'
  - '@JagadishDhanamjayam'
ha_platforms:
  - binary_sensor
  - climate
  - cover
  - diagnostics
  - sensor
  - switch
description: 如何将 Actron Air 空调控制器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Actron Air

**Actron Air** 集成 允许你将 [Actron Air](https://www.actronair.com.au/) 空调控制器接入 Home Assistant 进行控制。

## 前提条件

你必须拥有一台配备 Neo 或 Que 控制器的 **Actron Air** 空调，具有可用的互联网连接，并且已使用电子邮件地址注册。

## 支持的设备

此集成支持 Actron Air Neo 和 Que 控制器。

## 配置

要将 Actron Air hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=actron_air)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=actron_air) 按钮。

- 搜索 **Actron Air** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 支持的功能

### 二元传感器

该集成会为你的 Actron Air 空调添加 **清洁滤网** 和 **除霜模式** 二元传感器。

### 气候

该集成会为主空调系统以及每个区域创建一个气候实体。主空调机组将根据 Actron Air 应用中的名称进行显示。你可以通过此实体设置温度、运行模式和风速。

每个区域将显示为单独的气候实体。你可以按区域设置温度和运行模式（如果你的空调支持）。

### 遮盖

该集成会为每个区域创建一个遮盖实体，用于报告风阀位置（开启百分比）。

:::note
这些实体为只读。Actron Air API 不支持手动控制风阀开启。
:::
### 传感器

该集成会将以下传感器添加到 Home Assistant，用于你的空调：

- 压缩机容量
- 压缩机追踪温度
- 压缩机实时温度
- 压缩机模式
- 压缩机功率
- 压缩机转速
- 风速
- 室外温度

该集成会为连接到空调的每个外设添加以下传感器：

- 电池电量
- 湿度
- 温度

### 开关

该集成会将 **外出模式**、**持续送风**、**静音模式** 和 **强劲模式**（如果支持）开关添加到你的 Actron Air 空调。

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

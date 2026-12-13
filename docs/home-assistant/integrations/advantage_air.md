---
title: Advantage Air
ha_release: 0.117
ha_domain: advantage_air
ha_integration_type: hub
ha_category:
  - Heat pumps & air conditioning
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@Bre77'
ha_platforms:
  - binary_sensor
  - climate
  - cover
  - diagnostics
  - light
  - select
  - sensor
  - switch
  - update
description: 将 Advantage Air 空调控制器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Advantage Air

**Advantage Air** 集成 允许您在 Home Assistant 中控制 [Advantage Air](https://www.advantageair.com.au/) 空调控制器。

## 先决条件

运行 [MyPlace](https://play.google.com/store/apps/details?id=com.air.advantage.myair5)、[e-zone](https://play.google.com/store/apps/details?id=com.air.advantage.ezone) 或 [zone10e](https://play.google.com/store/apps/details?id=com.air.advantage.zone10) 的墙挂式 Android 平板电脑必须具有静态 IP，您将在 Home Assistant 的集成页面中输入该 IP。

## 配置

要将 Advantage Air hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=advantage_air)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=advantage_air) 按钮。

- 搜索 **Advantage Air** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 实体

### 温控

该集成将为找到的每个空调系统以及每个受温度控制的区域创建温控实体。主温控实体将为其支持的每种 [MyComfort](https://www.advantageair.com.au/wp-content/uploads/2019/10/MyComfort.pdf) 温度模式提供一个预设。

- MyZone（默认）- 使用 MyZone 选择平台选择将用于温度控制的区域。将其设置为“Inactive”将使用回风口温度。e-zone 系统不支持任何 MyComfort 温度模式，因此将始终处于 MyZone 预设，且 MyZone 设置为“Inactive”。
- MyTemp - 使用主温控实体在制冷、制热和关闭之间切换。使用区域温控实体设置每个区域的目标温度。
- MyAuto - 使用所有区域的平均温度进行温度控制。设置为制热/制冷模式时，可以分别调整制热和制冷目标温度，MyAir 系统将根据需要自动在制热和制冷之间切换。

### 遮盖

该集成将为每个不受温度控制的空调区域创建遮盖实体（cover），允许您以 5% 的增量手动将开度从 0% 调整到 100%。

使用 MyPlace 时，任何百叶窗和/或车库门都将创建为遮盖实体。

### 传感器

该集成将为多个方面创建传感器实体：

- 空气滤网传感器显示是否需要更换。
- 将为“time to on”和“time to off”功能创建两个传感器实体。使用 `advantage_air.set_time_to` 动作更改这些设置。
- 每个受温度控制的区域都将有一个传感器来显示温度（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)），以及风阀的开度。
- 每个带有无线温度传感器或运动传感器的区域都将有一个报告其无线 RSSI 的传感器。

### 二进制传感器

该集成将为每个带有运动传感器的区域创建二进制传感器。

### 开关

该集成将创建开关实体，用于切换 MyFan/ezFan 设置、切换空调新风模式，以及切换 MySleep$aver（如果您的硬件支持）。

使用 MyPlace 时，任何继电器都将创建为开关实体。

### 选择

MyZone 选择实体，允许您更改用于“MyZone”功能的区域。将其设置为“Inactive”以使用回风口温度。

### 更新

更新平台显示控制器应用是否需要更新。

### 灯光

使用 MyLights 或 MyPlace 时，将为每个灯创建灯光实体。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 数据更新

该集成每 15 秒 轮询 一次墙挂式平板电脑。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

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

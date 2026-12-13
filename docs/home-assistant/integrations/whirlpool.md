---
title: Whirlpool Appliances
ha_release: 2022.10
ha_domain: whirlpool
ha_integration_type: hub
ha_category:
  - Laundry
  - Cooking
  - Heat pumps & air conditioning
ha_iot_class: Cloud Push
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@abmantis'
  - '@mkmer'
ha_platforms:
  - binary_sensor
  - button
  - climate
  - diagnostics
  - light
  - number
  - select
  - sensor
description: 将 Whirlpool 家电与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Whirlpool Appliances

**Whirlpool Appliances** 集成允许您将 Whirlpool、Maytag、KitchenAid 和 Consul 家电连接到 Home Assistant。

## 支持的设备

以下家电已确认可以使用，但其他型号也可能正常工作。

空调：

- Whirlpool SPIW309A2WF
- Whirlpool SPIW312A2WF
- Whirlpool SPIW409A2WF

洗衣机：

- Whirlpool WTW6120HW2
- Whirlpool WTW8127LW1
- Maytag MHW8630HW0

烘干机：

- Whirlpool WGD8127LW3

## 前提条件

- 有效的 Whirlpool（或相关品牌）账户凭据。
- 已在官方 Whirlpool（或相关品牌）移动应用中注册的家电。

## 配置

要将 Whirlpool Appliances hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=whirlpool)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=whirlpool) 按钮。

- 搜索 **Whirlpool Appliances** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Username`**：您的 Whirlpool（或相关品牌）账户的用户名。
- **`Password`**：您的 Whirlpool（或相关品牌）账户的密码。
- **`Region`**：您的账户注册所在的区域。
- **`Brand`**：移动应用的品牌。它可能与家电的品牌相同，也可能不同。

## 支持的功能

此 集成 将家电映射为 Home Assistant 中的实体（entity）。一台家电可能由一个或多个实体表示。

- [二进制传感器](#binary-sensor)
- [按钮](#button)
- [气候](#climate)
- [灯光](#light)
- [数字](#number)
- [选择](#select)
- [传感器](#sensor)

### 二进制传感器

二进制传感器平台提供以下功能：

- 洗衣机/烘干机机门的状态（打开/关闭）

### 按钮

按钮平台提供以下功能：

- 停止烤箱腔体的当前烹饪程序

### 气候

`whirlpool` 气候平台将 Whirlpool 空调系统集成到 Home Assistant 中，允许通过用户界面控制家电。当前室内温度也会显示在恒温器卡片上。

以下动作（action）也可用：

- [**set_hvac_mode**](/home-assistant/integrations/climate/#action-set-hvac-mode)（`off`、`heat`、`cool`、`fan_only`）
- [**目标温度**](/home-assistant/integrations/climate/#action-set-temperature)
- [**开启/关闭**](/home-assistant/integrations/climate/#action-turn-on)
- [**风扇模式**](/home-assistant/integrations/climate/#action-set-fan-mode)（`low`、`medium`、`high`）
- [**摆风模式**](/home-assistant/integrations/climate/#action-set-swing-mode)（`off`、`horizontal`）

### 灯光

灯光平台提供以下功能：

- 打开或关闭烤箱腔体的灯

具有两个腔体的烤箱为上腔体和下腔体提供单独的灯光实体。

### 数字

数字平台为烤箱提供以下实体：

- **目标温度**：设置烤箱腔体的目标温度，同时保持当前的烹饪模式。

:::important
如果烤箱处于空闲状态，设置目标温度将以设定的温度启动烘焙循环。
:::

### 选择

选择平台为冰箱提供以下实体：

- **温度级别**：设置冰箱的温度级别。可用选项为 `-4 °C`、`-2 °C`、`0 °C`、`3 °C` 和 `5 °C`。

选择平台为烤箱提供以下实体：

- **烹饪模式**：设置烤箱腔体的烹饪模式，同时保持当前的目标温度。选择 `Standby` 将通过停止当前烹饪来关闭烤箱。

### 传感器

`whirlpool` 传感器平台将 Whirlpool 洗衣机和烘干机系统集成到 Home Assistant 中，允许将机器状态、剩余时间以及“即洗”（wash & go）储水罐填充状态作为每台设备的传感器进行查看。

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

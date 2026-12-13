---
title: Vallox
ha_release: 0.96
ha_domain: vallox
ha_integration_type: device
ha_category:
  - Fans & ventilation
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@andre-richter'
  - '@slovdahl'
  - '@viiru-'
  - '@yozik04'
ha_platforms:
  - binary_sensor
  - date
  - fan
  - number
  - sensor
  - switch
description: 将 Vallox 新风设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Vallox

**Vallox** 集成 集成可让您控制 [vallox_websocket_api](https://github.com/yozik04/vallox_websocket_api) 支持的任何 Vallox 新风设备（点击链接查看支持的设备列表）。

## 配置

要将 Vallox device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=vallox)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=vallox) 按钮。

- 搜索 **Vallox** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：您的 Vallox 设备的主机名或 IP 地址。

## 平台

### 风扇

此集成的风扇平台允许您控制整个设备。您可以使用切换开关打开/关闭设备、调节风扇速度，以及选择通风配置文件。

### 传感器

传感器平台允许您监控各种指标，例如风扇速度、空气温度、湿度、剩余滤网寿命、热交换芯状态等。

### 二进制传感器

二进制传感器平台允许您监控后置加热器的状态。

### 开关

开关平台允许您锁定热回收旁通。

### 数字

数字平台允许您更改设备为 **Home**、**Away** 和 **Boost** 预设存储的设置。

- **Fan speed (Home)**、**Fan speed (Away)** 和 **Fan speed (Boost)**：预设的风扇速度，范围为 1 到 100%。
- **Supply air temperature (Home)**、**Supply air temperature (Away)** 和 **Supply air temperature (Boost)**：送风的目标温度，范围为 5 到 25 °C。

### 日期

日期平台允许您设置滤网更换日期。

## 风扇预设

**Vallox** 风扇 实体 的预设即为您设备的通风模式。要在用户界面中切换它们，请选择风扇并选择一个预设。在自动化和脚本中，请使用 `fan.set_preset_mode` 动作并指定以下值之一：

- **Home**：`home`
- **Away**：`away`
- **Boost**：`boost`
- **Fireplace / Custom**：`fireplace`。此模式在固件 2.0.20 中更名为 **Custom**。
- **Extra**：`extra`
- **Auto**：`auto`。需要固件 3.1.4 或更新版本。

设备不会报告其支持哪些模式，因此风扇始终列出全部六个预设。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 数据更新

此集成每 60 秒轮询一次 Vallox 设备。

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

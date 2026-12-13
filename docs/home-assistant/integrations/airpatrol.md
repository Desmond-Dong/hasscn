---
title: AirPatrol
ha_release: 2026.1
ha_domain: airpatrol
ha_integration_type: device
ha_category:
  - Heat pumps & air conditioning
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@antondalgren'
ha_platforms:
  - climate
  - sensor
description: 有关如何将 Airpatrol 空调控制器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# AirPatrol

**Airpatrol** 集成 允许您在 Home Assistant 中通过 [Airpatrol](https://www.airpatrol.com/) 设备控制空调设备。

## 前提条件

:::important
您的 Airpatrol WiFi 设备必须先通过 Airpatrol 原生应用程序进行配置，然后才能与此集成（integration）一起使用。这包括设置 Wi-Fi 连接以及任何初始设备配置。
:::

## 配置

要将 AirPatrol device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=airpatrol)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=airpatrol) 按钮。

- 搜索 **AirPatrol** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Email`**：您在 Airpatrol 应用程序中账户的电子邮箱。
- **`Password`**：您在 Airpatrol 应用程序中账户的密码。

## 支持的功能

### Climate

该集成将为发现的每套空调系统创建一个 climate 实体（entity）。该 climate 实体允许您控制：

- **HVAC 模式**：设置运行模式，例如关闭、制热和制冷。
- **目标温度**：设置制热或制冷的期望温度。
- **风扇模式**：控制风扇速度（如果您的系统支持）。

### 传感器

该集成将为发现的每套空调系统创建以下传感器：

- **温度**：显示房间内的当前温度（°C）。
- **湿度**：显示房间内的当前湿度。

## 数据更新

该集成每分钟轮询一次 Airpatrol 云端。

## 已知限制

某些功能可能不可用，具体取决于您的 Airpatrol 型号和固件版本。请查阅您的特定设备的 Airpatrol 文档以了解可用功能。此集成仅在 **Airpatrol WiFi v5** 上进行过测试。

## 移除集成

此集成遵循标准的集成移除流程，无需额外的步骤。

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

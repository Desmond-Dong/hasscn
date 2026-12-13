---
title: Flexit Nordic (BACnet)
ha_release: 2024.1
ha_domain: flexit_bacnet
ha_integration_type: device
ha_category:
  - Fans & ventilation
ha_iot_class: Local Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@lellky'
  - '@piotrbulinski'
ha_platforms:
  - binary_sensor
  - climate
  - number
  - sensor
  - switch
description: 有关如何将 Flexit 新风机组集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Flexit Nordic (BACnet)

将 [Flexit](https://www.flexit.no/en/) Nordic 系列新风机组集成到 Home Assistant 中。

## 前提条件

您的 Flexit 设备应配备以太网端口，且无需额外的模块。此集成通过以太网使用 BACnet 协议进行通信。

要配置此集成，您需要获取设备的 IP 地址和设备 ID（Device ID）。

1. 在手机上打开 Flexit Go 应用。
2. 在主屏幕上，选择**查找产品**按钮。
3. 选择您的设备并选择**连接**。
4. 输入安装商代码（默认：1000）并选择**登录**。
5. 前往**更多** > **安装商** > **通信** > **BACnet 设置**。
6. 记下**IP 地址**和**设备 ID**。

## 配置

要将 Flexit Nordic (BACnet) device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=flexit_bacnet)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=flexit_bacnet) 按钮。

- 搜索 **Flexit Nordic (BACnet)** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`IP address`**：您的 Flexit Nordic 设备的 IP 地址。
- **`Device ID`**：您的 Flexit Nordic 设备的设备 ID。通常为 2。

## 平台

此集成支持以下平台。

### 空调（Climate）

此集成添加了一个空调实体（entity），带有预设通风模式和风扇模式的控制，并具有温度状态。

### 传感器（Sensor）

此集成添加了多个传感器实体，用于读取设备的不同数据。目前支持以下传感器：

 - 室外空气温度
 - 送风温度
 - 排风温度
 - 抽气温度
 - 抽气湿度（仅限内置湿度传感器的机组）
 - 房间温度
 - 壁炉通风剩余时长
 - 快速通风剩余时长
 - 送风风扇控制信号
 - 送风风扇
 - 排风风扇控制信号
 - 排风风扇
 - 电加热器功率
 - 空气滤网运行时间
 - 热交换器效率
 - 热交换器转速

### 二进制传感器（Binary sensor）

此集成添加了一个名为 _Air filter polluted_（滤网已污染）的二进制传感器实体，用于提示是否需要更换机组内的滤网。

### 数字（Number）

此集成添加了用于设置各模式下风扇设定值的实体：

 - 离家（Away）
 - 在家（Home）
 - 壁炉（Fireplace）
 - 高速（High）
 - 抽油烟机（Cooker hood）

此集成还添加了用于设置剩余时间（分钟）的实体：

 - 壁炉模式运行时间（以分钟为单位）

### 开关（Switch）

此集成添加了以下开关：

- _Electric heater_（电加热器），用于控制机组内的加热元件。

### 关于关闭设备的说明

Flexit 建议不要在面向普通用户的界面中提供关闭机组的功能。因此，该功能将来会从此集成中移除。

关闭机组的后果可能代价高昂且影响广泛。例如，在冰点温度下可能会出现冷凝问题，转轮式热交换器也可能会结冰。

如果您需要关闭机组，请务必采取所有必要的预防措施，例如为系统安装防冻风阀。

此外，Flexit 建议在更换滤网之前先将机组从电源插座上拔下。为防止损坏，在拔下设备电源之前，请务必先从控制面板（或将来通过 Home Assistant 中的动作）启动受控关机。

## 数据更新

此集成默认每 60 秒轮询一次 Flexit 设备的数据。此间隔不可配置。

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

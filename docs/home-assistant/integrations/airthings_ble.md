---
title: Airthings BLE
ha_release: 2022.11
ha_domain: airthings_ble
ha_integration_type: device
ha_category:
  - Air quality
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@vincegio'
  - '@LaStrada'
ha_platforms:
  - sensor
description: 通过 Bluetooth LE 设置 Airthings 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Airthings BLE

将 Airthings BLE 传感器 集成到 Home Assistant 中。

[Airthings](https://www.airthings.com/) 提供多种用于测量空气质量的 设备。最初专注于氡气传感器，每台设备都提供多个不同的传感器，用于监测家中常见的、会导致空气质量变差的污染物。

## 前提条件

- 一台受支持的 Airthings 设备（参见[支持的设备](#supported-devices)），位于您的 Home Assistant 主机或支持主动连接的 [Bluetooth 代理](/home-assistant/connectivity/bluetooth/#remote-adapters-bluetooth-proxies)的蓝牙范围内。
- 一个正常工作的 [Bluetooth](/home-assistant/integrations/bluetooth) 集成。
- 设备必须使用蓝牙连接。除 Wave Gen. 1 外，所有受支持的设备都可以改用 SmartLink 连接，以附近的 Airthings 设备作为集线器。
  - 此时，只有在您向设备挥手或按下其按钮后，蓝牙才会短暂开启，Home Assistant 无法读取它。
  - 尚未设置连接方式的 Wave Enhance 或 Corentium Home 2 也是如此。参见[从 SmartLink 切换到蓝牙](#switching-from-smartlink-to-bluetooth)。
- 设备固件为最新版本。在添加设备之前，请先在 Airthings 应用中更新固件。

### 从 SmartLink 切换到蓝牙

设备只能使用 SmartLink 或蓝牙其中一种方式，不能同时使用。如果设备当前通过 SmartLink 向 Airthings 应用发送实时读数，切换到蓝牙将停止实时读数。

如果在添加设备时 Airthings 应用提供了 SmartLink 选项，请选择 **I prefer to connect with Bluetooth**。对于已添加的设备：

1. 在 Airthings 应用中，打开设备的设置。**Connectivity** 会显示设备使用的是 SmartLink 还是蓝牙。
2. 选择 **Reset connectivity**。
3. 确保设备已通电，并靠近设备。向 Wave Plus、Wave Radon 或 Wave Mini 挥手，或按下 Wave Enhance 或 Corentium Home 2 上的按钮，以便应用能够通过蓝牙连接到它。
4. 再次选择 **Reset connectivity**。这将清除 SmartLink 配置并将设备切换到蓝牙，而不会影响您的传感器数据。在 Wave Plus、Wave Radon 或 Wave Mini 上，请取出电池，并在应用提示时重新装入。

## 配置

要将 Airthings BLE device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=airthings_ble)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=airthings_ble) 按钮。

- 搜索 **Airthings BLE** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Device`**：要添加的 Airthings 设备。设备按型号和序列号显示。

一旦 [Bluetooth](/home-assistant/integrations/bluetooth) 集成启用并正常工作，Airthings BLE 集成将自动发现设备。其中包括设备名称及其序列号。

有两种方法可以获取 Airthings 设备的 10 位序列号：
1. 在设备背面，位于磁性背板下方。
2. 在 Airthings 应用中，打开设备的设置。序列号列在那里。

此集成使用序列号的后 6 位数字。

## 支持的设备

- Wave Gen. 1
- Wave Radon
- Wave Mini
- Wave Plus
- Wave Enhance
- Corentium Home 2

## 传感器

根据设备型号添加到 Home Assistant 的传感器实体：
- 湿度
- 照度
- 气压（相对气压，取决于住宅海拔）
- 氡 1 天和长期平均值，以及等级
- 氡 7 天、30 天和 1 年平均值，以及等级（Corentium Home 2）。7 天和 30 天传感器默认禁用。
- 温度
- VOC
- Co2
- 电池电量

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

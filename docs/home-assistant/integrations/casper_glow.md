---
title: Casper Glow
ha_release: 2026.4
ha_domain: casper_glow
ha_integration_type: device
ha_category:
  - Bulbs & lamps
  - Health & wellbeing
ha_iot_class: Local Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@mikeodr'
ha_platforms:
  - binary_sensor
  - button
  - diagnostics
  - light
  - select
  - sensor
description: 有关如何将 Casper Glow 灯具集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Casper Glow

**Casper Glow** 集成 允许您通过蓝牙从 Home Assistant 控制 [Casper Glow](https://casper.com/products/glow) 灯具。Casper Glow 是一款便携式可调光灯，专为辅助睡眠而设计，具有柔和的渐暗序列，可逐渐降低亮度以帮助您入睡。您可以将其加入睡前自动化（automation）中，以控制亮度级别。

## 支持的设备

支持以下设备：

- Casper Glow（在蓝牙中识别为 "Jar"）

## 前提条件

在设置集成之前，请确保：

1. 您的 Home Assistant 主机配有蓝牙适配器。
2. Casper Glow 已开机并在蓝牙范围内。

## 配置

要将 Casper Glow device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=casper_glow)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=casper_glow) 按钮。

- 搜索 **Casper Glow** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Bluetooth address`**：您的 Casper Glow 灯具的蓝牙地址。发现的设备会自动显示。

## 支持的功能

### 实体

**Casper Glow** 集成 提供以下实体（entity）。

#### 二进制传感器

- **Dimming paused**
  - **描述**：指示 Glow 的渐暗序列当前是否已暂停。
- **Charging**
  - **描述**：指示 Glow 当前是否正在充电。

#### 按钮

- **Pause dimming**
  - **描述**：暂停渐暗，保持当前亮度级别，直到恢复。

- **Resume dimming**
  - **描述**：从上次中断的地方恢复渐暗。

#### 灯

- **Casper Glow**
  - **描述**：控制 Glow 灯的开关状态和亮度。亮度映射为五个级别。

#### 传感器

- **Battery**
  - **描述**：以百分比报告 Glow 当前的电池电量。

- **Dimming end time**（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）
  - **描述**：显示当前渐暗序列预计结束的时间。该值是一个时间戳，仅在轮询间隔内发生显著变化时更新，例如暂停或恢复渐暗，或手动调整实体灯具。

#### 选择器

- **Dimming time**
  - **描述**：配置渐暗序列在灯关闭之前持续多长时间。您可以选择 15、30、45、60 或 90 分钟。新的渐暗时间将在下次开灯时生效。

## 示例

### 睡前例行程序

每晚在设定的时间开始渐暗序列。此蓝图（blueprint）让您选择就寝时间和灯具渐暗所需的时间，以便在您就寝时 Glow 已准备就绪。

### 检测到移动时暂停

在您还没睡下时防止灯具变暗。此蓝图会在检测到移动时暂停渐暗序列，使灯具保持其亮度，直到您安顿下来。

### 开灯并保持在小夜灯级别

打开 Glow 并让它渐暗至柔和的小夜灯亮度，然后保持在该级别。此蓝图会启动渐暗序列，并在剩余设定分钟数时自动暂停，让房间整夜保持柔和的光晕。

:::note
`sensor.jar_dimming_end_time` 传感器默认处于禁用状态。您必须手动启用它，此蓝图才能正常工作。
:::

## 数据更新

**Casper Glow** 集成 通过被动蓝牙广播检测设备。所有状态更新均通过每 30 秒主动轮询设备来获取——例如，用于检测直接在灯具上或通过 Casper 应用程序所做的更改。

## 已知限制

- 亮度仅限于五个离散级别。集成会将这些级别映射到 Home Assistant 的 0-255 亮度范围，并吸附到最接近的支持级别。
- 集成通过蓝牙通信，因此灯具必须保持在 Home Assistant 蓝牙适配器的范围内。
- 一次只能有一个与 Glow 的活动蓝牙连接。如果 Casper 应用程序已连接，Home Assistant 可能无法连接到设备。

## 故障排除

### 未发现设备

请确保 Glow 灯已开机并在蓝牙范围内。如果仍未出现，请尝试将其翻转以关闭再打开灯具。确保没有其他蓝牙设备（如 Casper 应用程序）正与其保持连接。

### 灯具显示为不可用

这通常意味着蓝牙连接已丢失。请检查灯具是否已开机并在范围内。将灯具移近蓝牙适配器可能会有所帮助。

### 重置灯具

如果灯具仍然无响应，重启或恢复出厂设置可能会有所帮助。

- 要重启，请按住 Glow 上的两个按钮，直到它短暂亮起。这大约需要 30 秒。
- 要将 Glow 恢复出厂设置，请在按住其中一个按钮的同时，按下另一个按钮 6 次。
  - 这会将设备恢复为默认设置，并将其从任何已配置的 Glow 灯组中移除（在 Home Assistant 之外的 Casper 应用程序中配置）。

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

---
title: Helty Flow
ha_release: 2026.7
ha_domain: helty
ha_integration_type: device
ha_category:
  - Fans & ventilation
ha_iot_class: Local Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@ebaschiera'
ha_platforms:
  - button
  - fan
  - sensor
description: 将 Helty Flow 新风机组与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Helty Flow

**Helty Flow** 集成 集成可让您控制带有智能 Wi-Fi 接口的 [Helty Flow](https://www.heltyair.com/) 分散式热回收新风机组（也称为 <abbr title="Mechanical ventilation with heat recovery">MVHR</abbr> 机组）。该集成直接在您的本地网络上与机组通信，因此即使没有互联网连接也能正常工作。

## 支持的设备

Helty Flow 系列中任何带有智能 Wi-Fi 接口的机组都应能正常工作，包括：

- FlowPLUS
- FlowULTRA
- Flow40
- Flow120
- FlowMANHATTAN

该集成是针对 FlowPLUS 开发并验证的。其他型号使用相同的 Wi-Fi 接口，预计也兼容。

## 不支持的设备

配备较新控制面板（即通过 Helty Home 应用管理的面板）的机组不受支持。该面板不会在本地网络上响应，而是向制造商的云服务上报数据，因此请使用 [Helty Flow Cloud](/home-assistant/integrations/helty_cloud/) 集成来控制这些机组。

没有任何智能接口的机组（例如仅提供 RS-485 连接的型号）不受支持，因为它们不提供此网络协议。

## 配置

要将 Helty Flow device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=helty)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=helty) 按钮。

- 搜索 **Helty Flow** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：Helty Flow 机组在您网络中的 IP 地址或主机名。例如 `192.168.1.42` 或 `helty-flow-bedroom.local`。建议使用静态地址（DHCP 保留），以免地址随时间变化。

## 支持的功能

该集成为每台已配置的机组创建一个设备，提供一个风扇实体、一组传感器和一个按钮。

### 风扇

- **通风**
  - **描述**：打开和关闭通风，设置四档风速之一，并选择预设模式（**Boost**（强力）、**Night**（夜间）或 **Free cooling**（自由冷却））。

### 传感器

- **室内温度**
  - **描述**：机组测量的您家中空气的温度。
- **室外温度**
  - **描述**：机组测量的室外空气的温度。
- **室内湿度**
  - **描述**：机组测量的您家中空气的相对湿度。

### 按钮

- **重置滤网**
  - **描述**：重置机组的滤网寿命计数器。更换滤网后请按下此按钮，以便机组从头开始跟踪新滤网的寿命。

## 数据更新

Home Assistant 每 60 秒轮询一次机组。当您发送命令（例如更改风速或选择预设模式）时，集成会请求立即刷新，以便状态及时更新。

## 已知限制

由于制造商没有提供官方规范，该通信协议是通过逆向工程获得的。

机组不会通过其接口公开序列号或 MAC 地址，因此每台已配置的机组都通过其主机地址来标识。如果机组的 IP 地址发生变化，请将其移除并使用新地址重新添加。建议使用静态 IP（DHCP 保留）来避免此问题。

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

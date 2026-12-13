---
title: Tonewinner
ha_domain: tonewinner
ha_release: 2026.9
ha_integration_type: device
ha_category:
  - Speakers & audio
ha_iot_class: Local Push
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@emma-sg'
ha_platforms:
  - media_player
description: 有关如何将 Tonewinner 处理器和接收器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Tonewinner

**Tonewinner** 集成 集成允许您通过 RS-232 串口连接，从 Home Assistant 控制 [Tonewinner](https://en.tonewinner.com/) 的 AV 处理器、接收器和功放。

## 支持的设备

该集成已知可与 AT-500 配合使用，但也应适用于其他 Tonewinner 设备。

## 前提条件

此集成需要与您的设备进行串行连接。您可以将设备连接到运行 Home Assistant 的系统上的串行端口，也可以通过 [ESPHome](/home-assistant/integrations/esphome/) 串行代理在网络中访问该设备。更多详情，请参阅[设置串行连接](/home-assistant/connectivity/serial/#setting-up-a-serial-connection-in-home-assistant)。

- 一台带有 RS-232 串口的 Tonewinner 处理器或接收器。
- 接收器以 9600 波特率通信。如果您使用串口代理，请将其 UART 配置为 9600 波特率。

## 配置

要将 Tonewinner device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tonewinner)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tonewinner) 按钮。

- 搜索 **Tonewinner** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Port`**：接收器所连接的串口，例如 `/dev/ttyUSB0`。 列表中显示的是 Home Assistant 检测到的串口，包括 USB 转串口适配器和基于 ESPHome 的串口代理。如果您的端口 不在列表中，您可以手动输入其路径。

## 更改串口

若要稍后将接收器连接到其他串口，请在集成页面上选择 **重新配置**，然后选择新的端口。

## 支持的功能

### 媒体播放器控制

您可以使用 Home Assistant 来：

- 打开和关闭接收器。
- 控制音量（设置、增大和减小）以及静音。
- 选择输入源。
- 选择声音模式（例如 Direct、Pure、Stereo 或 All Stereo）。

## 已知限制

- 至少对于 AT-500 而言，设备在启动后的几秒钟内可能无法接受命令，并可能报告错误信息。启动过程完成后，状态应当会恢复正常。
- 在设置集成之前，设备需要已连接到串口，但设备可以处于开机或待机状态。在设置过程中，设备将被打开以读取其型号名称，如果之前处于待机状态，之后会恢复为待机状态。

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

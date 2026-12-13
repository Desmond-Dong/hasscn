---
title: Marantz RS-232
ha_release: 2026.11
ha_domain: marantz_rs232
ha_integration_type: hub
ha_category:
  - Speakers & audio
ha_iot_class: Local Push
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@balloob'
ha_platforms:
  - media_player
description: 介绍如何通过 RS-232 串口将 Marantz 功放集成到 Home Assistant 中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Marantz RS-232

**Marantz RS-232** 集成 让您可以通过 RS-232 串口控制 [Marantz](https://www.marantz.com/) 功放。它提供本地控制，并通过串口连接接收功放的状态变化。

借助它，您可以将功放加入电影之夜场景（该场景会选择电视输入源并设置聆听音量）、独立于主聆听区域控制附加区域，或在就寝时让某个区域进入待机状态，避免整夜开机。

## 支持的设备

该集成支持使用 2007 Marantz RS-232 协议的 Marantz 功放。

### 已测试的型号

该集成已在以下型号上测试通过：

- Marantz SR7002
- Marantz SR6004

其他使用 2007 Marantz 协议的功放也可能正常工作，但尚未经过测试。

## 前提条件

此集成需要与您的设备进行串行连接。您可以将设备连接到运行 Home Assistant 的系统上的串行端口，也可以通过 [ESPHome](/home-assistant/integrations/esphome/) 串行代理在网络中访问该设备。更多详情，请参阅[设置串行连接](/home-assistant/connectivity/serial/#setting-up-a-serial-connection-in-home-assistant)。

- 一台带有 RS-232 端口且使用 2007 Marantz 协议的 Marantz 功放。
- 在初始设置时请打开功放电源。

## 配置

要将 Marantz RS-232 hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=marantz_rs232)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=marantz_rs232) 按钮。

- 搜索 **Marantz RS-232** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Port`**：连接到功放的串口。选择本地串口或 ESPHome Serial Proxy。

设置完成后没有其他配置选项。

## 支持的功能

Home Assistant 会为每个受支持的区域添加一个媒体播放器 实体，让您可以独立控制各个区域。主区域始终会被添加。如果功放在 Home Assistant 连接时报告了附加的 **Multi-room A** 区域，Home Assistant 会为该区域添加一个名为 **Multi-room** 的独立媒体播放器。

每个区域的媒体播放器支持：

- 打开和关闭该区域。
- 设置音量以及增大或减小音量。对于 **Multi-room** 媒体播放器，音量控制调节的是功放的多房间输出音量，而不是主区域音量。
- 静音和取消静音。
- 选择输入源。

## 数据更新

该集成在连接时会启用自动状态反馈。使用功放遥控器或前面板所做的更改会通过串口连接推送到 Home Assistant，无需定期 轮询。

## 已知限制

- 输入源列表包含 2007 协议定义的所有源。某些输入源在您的功放上可能不可用，其名称也可能有所不同。
- 不支持调谐器预设、环绕声模式选择以及其他高级功放设置。
- 在功放的最低音量设置下，Home Assistant 可能无法显示数字音量级别。

## 故障排除

### 无法设置设备

#### 症状："Failed to connect"

设置表单显示 "Failed to connect"。

#### 描述

Home Assistant 无法通过所选串口与功放通信。

#### 解决方法

1. 确认功放使用 2007 Marantz 协议并且已通电。
2. 检查是否选择了正确的串口，并确保没有其他软件正在使用该串口。
3. 检查 RS-232 线缆和适配器的连接。
4. 如果您使用 ESPHome Serial Proxy，请检查其与 Home Assistant 和功放的连接。

### 功放变为不可用

如果串口连接丢失，实体会变为不可用，Home Assistant 会尝试重新连接。请检查线缆、适配器以及（如果使用的话）ESPHome Serial Proxy 的连接。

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

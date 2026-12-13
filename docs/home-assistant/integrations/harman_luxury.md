---
title: Harman Luxury Audio
ha_release: 2026.8
ha_domain: harman_luxury
ha_integration_type: device
ha_category:
  - Speakers & audio
ha_iot_class: Local Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@sbesh91'
ha_platforms:
  - media_player
description: 将 Harman Luxury 音频流媒体播放器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Harman Luxury Audio

**Harman Luxury Audio** 集成 集成（integration）可让您控制基于 Harman Luxury Audio（StreamUnlimited StreamSDK）平台构建的网络流媒体播放器，例如 Arcam Radia **ST5** 和 **ST60**，以及同类的 JBL 和 Mark Levinson 流媒体播放器。

它直接在您的本地网络上与设备通信，无需云账户。

## 配置

要将 Harman Luxury Audio device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=harman_luxury)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=harman_luxury) 按钮。

- 搜索 **Harman Luxury Audio** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

设备会通过 SSDP 自动发现。您也可以通过输入其主机名或 IP 地址手动添加。

- **`Host`**：流媒体播放器在您网络中的主机名或 IP 地址。

## 支持的设备

以下设备已知可以正常工作：

- Arcam Radia ST5
- Arcam Radia ST60

同一 Harman Luxury Audio / StreamUnlimited 平台上的其他流媒体播放器（包括 JBL 和 Mark Levinson 型号）预计也能工作，但尚未全部经过验证。

## 支持的功能

系统会为该设备创建一个媒体播放器实体（entity），提供以下功能：

- 播放状态（正在播放、已暂停、空闲）和待机状态
- 正在播放的信息：标题、艺术家、专辑、封面、时长和进度
- 音量级别和静音
- 传输控制（播放、暂停、停止、下一曲、上一曲）

## 数据更新

该集成每 10 秒轮询一次流媒体播放器。

## 已知限制

- 无法从 Home Assistant 控制电源。设备仅报告其电源状态；它由自身的遥控器、前面板或自动待机功能开关机。当设备处于待机状态时，媒体播放器会显示 `off`，但不提供开机/关机功能。
- 传输控制取决于当前的活动音源。Spotify Connect 和 AirPlay 由发送端应用控制：设备可以暂停它们，但只有源应用才能恢复播放。因此，只有当当前音源报告传输按钮可用时，才会显示这些按钮。对于这些音源，请使用源应用来开始或恢复播放。

## 移除集成

此集成遵循标准的集成移除流程。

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

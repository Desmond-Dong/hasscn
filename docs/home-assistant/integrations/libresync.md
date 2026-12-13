---
title: LibreSync
ha_categories:
  - media_entertainment.speakers_audio
ha_domain: libresync
ha_ssdp: true
ha_integration_type: device
ha_release: 2026.11
ha_codeowners:
  - '@drsound'
ha_config_flow: true
ha_platforms:
  - media_player
ha_iot_class: Local Push
ha_quality_scale: bronze
ha_category:
  - Speakers & audio
description: 如何将基于 Libre Wireless LibreSync 平台构建的音频中心（例如 Platin Stereo Hub）集成到 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# LibreSync

**LibreSync** 集成 集成让您可以通过本地网络控制基于 Libre Wireless LibreSync 平台构建的音频中心，例如 Platin Stereo Hub。它无需云账户，厂商的应用程序仅在中心的初始设置时才需要使用。

## 使用场景

- 在仪表盘上显示中心正在播放的内容及其来源。
- 通过自动化在晚上降低音量。
- 来电时暂停播放。

## 支持的设备

该集成已在以下设备上测试过：

- Platin Stereo Hub，固件 1.52

相同的硬件和软件也以其他品牌销售，预计可以正常工作，但尚未经过测试：System Audio Stereo Hub、Buchardt Audio Stereo Hub、Econik Stereo Hub 和 Triangle Compact Stereo Hub。

基于 Libre LS10 模块构建的较新中心，例如 Platin Stereo Hub HT（新一代，型号 PTX3）和 Platin Surround Hub，目前不受支持，集成会拒绝添加它们。在这些中心上，承载音量和播放控制的 7777 端口不接受集成的连接。

## 前提条件

- 中心必须与 Home Assistant 连接到同一网络，并已在厂商的应用程序中完成设置。
- Home Assistant 必须能够通过 TCP 端口 50006 和 7777（用于控制中心）以及 TCP 端口 38400（添加时中心在此端口上描述自身）访问中心。

## 配置

要将 LibreSync device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=libresync)

LibreSync 可以被 Home Assistant 自动发现。如果发现了一个实例，
它将显示为 **已发现**。然后您就可以立即进行设置。

<details>
<summary>手动配置步骤</summary>

如果没有被自动发现，别担心！您可以设置一个
手动集成条目：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=libresync) 按钮。

- 搜索 **LibreSync** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：中心的主机名或 IP 地址，例如 `192.168.1.50`。您可以在路由器的已连接设备列表中找到它。

## 支持的功能

### 媒体播放器

中心由一个媒体播放器实体表示，该实体提供：

- 播放状态，包括声音是否来自物理输入。
- 来源选择，可从中心报告的输入列表中选择。
- 音量控制。
- 播放、暂停、停止、下一曲和上一曲，适用于流式传输到中心的内容。
- 当前曲目的标题、艺术家、专辑、封面、时长和进度。

## LibreSync 自动化示例

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：晚上降低音量

- **触发器**：时间：22:00
- **动作**：媒体播放器：将中心的音量设置为 20%

<details>
<summary>晚上降低音量的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Lower the hub volume in the evening"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: media_player.volume_set
      target:
        entity_id: media_player.stereo_hub
      data:
        volume_level: 0.2
```

</details>

</details>

### 自动化：来电时暂停播放

此示例使用适用于 Android 的 Home Assistant Companion 应用的电话状态传感器。暂停功能对流式传输到中心的内容有效，对物理输入无效。

- **触发器**：状态：电话开始响铃
- **动作**：媒体播放器：暂停中心

<details>
<summary>来电时暂停播放的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Pause the hub on an incoming call"
  triggers:
    - trigger: state
      entity_id: sensor.phone_phone_state
      to: "ringing"
  actions:
    - action: media_player.media_pause
      target:
        entity_id: media_player.stereo_hub
```

</details>

</details>

## 数据更新

中心会在音量、来源、播放状态和曲目信息发生变化时主动推送，因此 Home Assistant 通常会在一秒内反映这些变化。集成还会每 30 秒联系一次中心，以此检测已断电的中心。

## 已知限制

- **无开/关控制。** 中心的电源按钮并不是通常意义上的关机。它只是停止播放，一旦有内容开始播放，中心就会自动重新开启。因此媒体播放器没有开/关控制。
- **无静音控制。** 中心没有可通过网络使用的静音命令。如果通过遥控器或厂商的应用程序将中心静音，Home Assistant 会将其显示为已静音。
- 不支持进度跳转、媒体浏览、扬声器分组和多房间功能。
- 不支持 EQ、房间校正和 EQ 预设。

## 故障排除

### 无法添加中心

如果设置时报告中心无法识别自身，请检查 Home Assistant 与中心之间是否有东西阻止了 TCP 端口 38400。如果端口是开放的，请将中心从电源上拔下，重新插上，等待一分钟，然后重试。中心通过该端口上的 UPnP 服务识别自身，该服务可能会在中心其余部分仍正常工作时停止响应；重启中心即可恢复。

### 中心不可用

检查中心是否已通电并连接到网络，以及 Home Assistant 与中心之间是否有东西阻止了 TCP 端口 50006 和 7777。当中心恢复后，集成会自动重新连接。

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

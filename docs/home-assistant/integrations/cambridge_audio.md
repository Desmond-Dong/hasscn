---
title: Cambridge Audio
ha_release: 2024.10
ha_domain: cambridge_audio
ha_integration_type: device
ha_category:
  - Speakers & audio
ha_iot_class: Local Push
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@noahhusby'
ha_platforms:
  - diagnostics
  - media_player
  - number
  - select
  - switch
description: 如何将 Cambridge Audio 接收机集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Cambridge Audio

**Cambridge Audio** 集成 允许您控制所有支持 [StreamMagic](https://www.cambridgeaudio.com/usa/en/products/streammagic) 应用的接收机和流媒体播放器。

该集成会自动发现所有已启用的区域（zone）和音源。每个区域都会作为一个媒体播放器设备添加，已启用的音源将作为输入源提供。如果所选音源支持，则支持媒体信息和控制功能（如播放、暂停、跳过）。该集成允许您在 Home Assistant 仪表盘中浏览预设、控制流媒体（Spotify、Tidal、Qobuz）以及播放电台。

## 支持的设备

此集成允许您连接以下设备：

- Cambridge Audio Evo One
- Cambridge Audio Evo 75
- Cambridge Audio Evo 150
- Cambridge Audio CXN
- Cambridge Audio CXN (v2)
- Cambridge Audio CXN100
- Cambridge Audio CXR120
- Cambridge Audio CXR200
- Cambridge Audio 851N
- Cambridge Audio MXN10
- Cambridge Audio AXN10
- Cambridge Audio EXN100
- Cambridge Audio Edge NQ

较旧的基于 RS-232 串口的功放（如 [CXA 系列](https://www.cambridgeaudio.com/usa/en/products/hi-fi/cx-series-2/cxa81)）使用不同的协议，目前不受支持。

## 配置

要将 Cambridge Audio device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=cambridge_audio)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=cambridge_audio) 按钮。

- 搜索 **Cambridge Audio** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：您设备的 IP 地址可以在 [StreamMagic 应用](https://www.cambridgeaudio.com/usa/en/products/streammagic)中找到该设备，然后选择 `Settings` → `IP address` 来查看。

## 数据更新

Cambridge Audio 设备会直接向 Home Assistant 推送数据，从而在设备状态变化、媒体信息和播放状态更新时实现即时更新。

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

## 可用的配置实体

该集成提供了一些用于配置设备设置的实体。支持以下实体：

- 显示屏亮度
- 前级（Pre-Amp）
- 提前更新
- 音频输出（扬声器选择）
- 控制总线（Control Bus）模式
- 房间校正
- 音量限制
- 均衡器状态

### 前级（Pre-Amp）

启用前级模式后，Home Assistant 可以控制设备的输出音量。

### 控制总线（Control Bus）

启用控制总线模式后，当您的后级功放通过控制总线接口连接到 Cambridge Audio 网络播放器时，Home Assistant 可以控制其输出音量。在这种情况下，可以禁用前级模式。网络播放器会以全音量向后级功放发送信号，后级功放的音量可以通过音量增大和减小控件进行控制。控制总线不支持将音量设置为特定值，只能增大或减小当前音量。

### 均衡器

如果您的设备支持，Home Assistant 可以启用或禁用均衡器。

## 播放媒体

Cambridge Audio 支持使用 `media_player.play_media` 动作播放多种格式。

### 示例：

Cambridge Audio 可以调用设备上保存的任何预设。使用预设的动作示例：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.cambridge_audio
data:
  media_content_type: "preset"
  media_content_id: "1"
```

使用 Airable 电台 ID 的动作示例：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.cambridge_audio
data:
  media_content_type: "airable"
  media_content_id: "12345678"
```

使用网络电台 URL 的动作示例：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.cambridge_audio
data:
  media_content_type: "internet_radio"
  media_content_id: "https://example.com/internet-radio/station_abcd.mp3"
```

## 浏览媒体

Cambridge Audio 集成允许您从仪表盘中浏览已保存的预设。
所有已保存的预设将按播放列表、艺术家和曲目进行分类。

## 故障排除

### 缺少跳过、随机播放和重复播放曲目的按钮

控制功能取决于当前选择的音源/服务。
界面会根据所选音源自动设置可用的控件。

### 缺少音量调节功能

只有一体式功放、处于前级模式的流媒体播放器，或通过控制总线接口连接到功放的流媒体播放器才支持音量控制。
如果您没有看到音量控件，则您的设备可能未配置为使用前级模式，或者控制总线功能未启用。
要检查并调整这些设置：

- 在网页浏览器中，访问您设备的 IP 地址，或打开 StreamMagic 应用，或在 Home Assistant 中打开该设备。
- 在设置中，将 **Pre-Amp** 设置为 **On**，或将 **Control Bus mode** 设置为 **Amplifier**。

### 无法从 Home Assistant 打开设备

Cambridge Audio 设备默认启用 ECO 模式，该模式会在设备断电时禁用网络接口。
可以通过在网页浏览器中访问设备的 IP 地址，或在 StreamMagic 应用中选择设置并将 **Standby Mode** 设置为 **Network standby** 来更改此设置。

---
title: Roku
ha_release: 0.86
ha_domain: roku
ha_integration_type: device
ha_category:
  - TV & streaming
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@ctalkington'
ha_platforms:
  - binary_sensor
  - diagnostics
  - media_player
  - remote
  - select
  - sensor
description: 将 Roku 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Roku

**Roku** 集成 集成允许您控制 [Roku](https://www.roku.com/) 媒体播放设备。此集成仅支持 Roku 媒体播放设备（例如电视棒、流媒体盒子和电视机）。所有其他智能家居产品（例如灯泡和摄像头）属于不同的生态系统。

## 配置

要将 Roku device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=roku)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=roku) 按钮。

- 搜索 **Roku** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

添加集成时，系统会要求您提供 host。除非您更改了主机名，否则这是指您 Roku 设备的 IP 地址。您可以在 Roku 设备的网络设置中、通过查看路由器，或使用网络扫描工具来查找 IP 地址或主机名。

如果您在连接时遇到问题，可能需要调整 Roku 设备上的设置以允许本地控制。常见设置为：`Settings / System / Advanced / Control by mobile apps / Network access`

## 选项

要为 Roku 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 Roku 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此设备的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/device-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

- **`Play Media Application ID`**：启动媒体播放时使用的应用程序 ID。默认值为 `15985`。该应用程序必须支持 PlayOnRoku API。

## 数据更新

Roku 集成每 10 秒轮询一次，以检查媒体播放的当前状态。可用应用程序和电视频道仅每 15 分钟获取一次。

## 支持的功能

### 实体（entity）

Roku 集成提供以下实体。

#### 二进制传感器（binary sensor）

- **耳机已连接传感器**
  - **描述**：耳机已连接传感器会告知您设备是否已连接耳机以进行私人聆听。
  - **可用设备**：全部

- **支持 AirPlay 传感器**
  - **描述**：支持 AirPlay 传感器会告知设备是否能够接受 AirPlay 连接。
  - **可用设备**：全部

- **支持以太网传感器**
  - **描述**：支持以太网传感器会告知设备是否能够通过以太网电缆连接。
  - **可用设备**：全部

- **支持查找遥控器传感器**
  - **描述**：支持查找遥控器传感器会告知设备是否支持查找遥控器功能。
  - **可用设备**：全部

#### 媒体播放器

该集成允许进行媒体播放控制，包括电源和信号源控制。它还支持通过“浏览媒体”选择信号源，例如文本转语音和摄像头。

#### 遥控器

该集成允许您发送遥控命令。它会自动为所有设备进行设置。

根据设备类型和制造商支持情况，当前支持以下命令：

- back
- backspace
- channel_down
- channel_up
- down
- enter
- find_remote
- forward
- home
- info
- input_av1
- input_hdmi1
- input_hdmi2
- input_hdmi3
- input_hdmi4
- input_tuner
- left
- play
- power
- replay
- reverse
- right
- search
- select
- up
- volume_down
- volume_mute
- volume_up

可以使用命令 `Lit_STRING` 输入字符串（例如 `Lit_example` 将输入 "example"）。字符串中允许使用标点符号和空格。

##### 示例

```yaml
action: remote.send_command
target:
  entity_id: remote.roku
data:
  command:
    - left
    - left
    - select
```

#### 选择（select）

- **应用程序控制**
  - **描述**：应用程序选择控件允许更改当前活动的应用程序。
  - **可用设备**：全部

- **频道控制**
  - **描述**：频道选择控件允许更改当前活动的电视频道。
  - **可用设备**：仅适用于 Roku TV 设备。

#### 传感器（sensor）

- **活动应用传感器**
  - **描述**：活动应用传感器会告知您当前活动应用程序的名称。
  - **可用设备**：全部

- **活动应用 ID 传感器**
  - **描述**：活动应用 ID 传感器会告知您当前活动应用程序的 ID。
  - **可用设备**：全部

### 信号源自动化

`media_player.select_source` 动作可用于在您的 Roku 设备上启动特定应用程序。

| 数据属性 | 可选 | 描述 | 示例 |
| ---------------------- | -------- | ----------- | ------- |
| `entity_id` | 否 | 指定特定的媒体播放器。 |
| `source` | 否 | 应用程序名称或应用程序 ID。 | Prime Video

#### 示例

```yaml
actions:
- action: media_player.select_source
  target:
    entity_id: media_player.roku
  data:
    source: "Prime Video"
```

或者，可以使用应用程序 ID 作为 `source`。请参阅[获取应用程序 ID](#obtaining-application-ids)。

```yaml
actions:
  - action: media_player.select_source
    target:
      entity_id: media_player.roku
    data:
      source: 20197
```

### 电视频道调谐

`media_player.play_media` 动作可用于在使用 OTA 天线的 Roku TV 设备上调谐到特定频道。

| 数据属性 | 可选 | 描述 | 示例 |
| ---------------------- | -------- | ----------- | ------- |
| `entity_id` | 否 | 指定特定的媒体播放器。 |
| `media_content_id` | 否 | 频道号。 | 5.1
| `media_content_type` | 否 | 媒体类型。 | `channel`

#### 示例

```yaml
actions:
  - action: media_player.play_media
    target:
      entity_id: media_player.roku
    data:
      media_content_id: 5.1
      media_content_type: channel
```

### 在 Roku 上播放

`media_player.play_media` 动作可用于发送媒体 URL（主要是视频）以在您的设备上直接播放。

此功能使用 PlayOnRoku API。如果您使用的是较旧的 Roku OS（11.5 之前），使用默认配置即可正常工作。或者，您可以通过 `Play Media Roku Application ID` 选项配置支持 PlayOnRoku API 的第三方应用程序。

以下第三方应用程序已通过此集成测试：

- [Media Assistant](https://channelstore.roku.com/details/625f8ef7740dff93df7d85fc510303b4/media-assistant)（ID：782875）

| 服务数据属性 | 可选 | 描述 | 示例 |
| ---------------------- | -------- | ----------- | ------- |
| `entity_id` | 否 | 指定特定的媒体播放器。 |
| `media_content_id` | 否 | 媒体 URL。 | `http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4`
| `media_content_type` | 否 | 媒体类型。 | `url`
| `extra.format` | 否 | 媒体格式。应为 `mp4`（支持 mov 和 m4v）、`mp3`、`hls`、`ism`（平滑流媒体）、`dash`（MPEG-DASH）、`mkv`、`mka`、`mks` 之一 | `mp4`
| `extra.name` | 是 | 媒体的名称。 | Big Buck Bunny
| `extra.thumbnail` | 是 | 媒体的缩略图 URL。 |
| `extra.artist_name` | 是 | 媒体艺术家的名称。 | Blender

#### 示例
```yaml
actions:
  - action: media_player.play_media
    target:
      entity_id: media_player.roku
    data:
      media_content_id: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
      media_content_type: url
      extra:
        format: "mp4"
        name: "Big Buck Bunny"
```

### 内容深层链接

`media_player.play_media` 动作可用于使用内容 ID 深层链接到频道应用程序中的内容。请参阅[获取内容 ID](#obtaining-content-ids) 以了解有关内容 ID 的更多信息。

| 数据属性 | 可选 | 描述 | 示例 |
| ---------------------- | -------- | ----------- | ------- |
| `entity_id` | 否 | 指定特定的媒体播放器。 |
| `media_content_id` | 否 | 媒体标识符。 | 291097
| `media_content_type` | 否 | 媒体类型。 | `app`
| `extra.content_id` | 否 | 传递给应用程序的唯一内容标识符。 | 8e06a8b7-d667-4e31-939d-f40a6dd78a88
| `extra.media_type` | 否 | 传递给应用程序的媒体类型。应为 `movie`、`episode`、`season`、`series`、`shortFormVideo`、`special`、`live` 之一 | movie

#### 示例

```yaml
actions:
  - action: media_player.play_media
    target:
      entity_id: media_player.roku
    data:
      media_content_id: 291097
      media_content_type: app
      extra:
        content_id: 8e06a8b7-d667-4e31-939d-f40a6dd78a88
        media_type: movie
```

### 摄像头流集成

`camera.play_stream` 动作可用于将摄像头流（HLS）直接发送到您的设备。此功能需要 [`stream` 集成](/home-assistant/integrations/stream)并使用 PlayOnRoku API。

#### 示例

```yaml
actions:
  - action: camera.play_stream
    target:
      entity_id: camera.camera
    data:
      media_player: media_player.roku
```

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 技巧与窍门

### 获取应用程序 ID

当前活动应用程序的 ID 可以在 `Active App ID` 诊断传感器中找到。

或者，您可以在浏览器或终端中手动向 `http://ROKU_IP:8060/query/apps` 发起 HTTP 请求（GET），以获取 XML 格式的已安装应用程序完整列表。

### 获取内容 ID

内容 ID 对于每个流媒体服务都是唯一的，格式各异，但通常是视频网页 URL 的一部分。以下是一些示例：

| 服务 | 应用 ID | URL 格式 | 内容 ID | 媒体类型
| ------- | ------ | ---------- | ---------- | ---------- |
| Disney Plus | 291097 | disneyplus.com/video/8e06a8b7-d667-4e31-939d-f40a6dd78a88 | 8e06a8b7-d667-4e31-939d-f40a6dd78a88 | movie
| Hulu | 2285 | hulu.com/series/american-dad-977c8e25-cde0-41b7-80ce-e746f2d2093f | american-dad-977c8e25-cde0-41b7-80ce-e746f2d2093f | series
| Spotify | 22297 | open.spotify.com/playlist/5xddIVAtLrZKtt4YGLM1SQ | spotify:playlist:5xddIVAtLrZKtt4YGLM1SQ | playlist
| YouTube | 837 | youtu.be/6ZMXE5PXPqU | 6ZMXE5PXPqU | live

## 已知限制

据了解，Roku 在 Roku OS 重大升级中会移除或限制本地控制功能。因此，设备在升级后功能可能会减少。

Roku 频道（例如 YouTube）由第三方维护，因此内容深层链接等功能的可用性可能会随时更改，恕不另行通知。

## 移除集成

可以通过以下步骤移除此集成：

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

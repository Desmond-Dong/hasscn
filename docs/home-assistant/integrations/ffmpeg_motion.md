---
title: FFmpeg Motion
ha_release: 0.27
ha_domain: ffmpeg_motion
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Cameras
  - Motion & presence
ha_iot_class: calculated
ha_quality_scale: legacy
ha_platforms:
  - binary_sensor
description: 关于如何集成基于 FFmpeg 的动态二进制传感器的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**FFmpeg Motion** 集成 允许您在 Home Assistant 中使用任何带有 [FFmpeg](https://www.ffmpeg.org/) 的视频源作为动态传感器。

:::note
如果 `ffmpeg` 进程损坏，传感器将不可用。要控制传感器的 FFmpeg 进程，请使用 `ffmpeg.start`、`ffmpeg.stop` 和 `ffmpeg.restart` 动作。
:::

## 动态检测

FFmpeg 没有动态检测滤镜，但可以使用场景滤镜来检测新场景/动态。您可以通过 'changes' 选项设置检测动态所需的画面变化程度，该值为帧之间变化的百分比。如果您想为 'changes' 设置一个非常小的值，还可以添加一个降噪滤镜。

## 配置

要在您的安装中添加带有动态检测的 FFmpeg，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: ffmpeg_motion
    input: FFMPEG_SUPPORTED_INPUT
```

```yaml
input:
  description: 与 FFmpeg 兼容的输入文件、流或视频源。
  required: true
  type: string
name:
  description: 覆盖前端中摄像头的名称。
  required: false
  type: string
initial_state:
  description: 随 Home Assistant 一起启动 `ffmpeg`。
  required: false
  type: boolean
  default: true
changes:
  description: 两帧之间需要变化多少才能检测为动态，以百分比表示（值越低越灵敏）。
  required: false
  type: integer
  default: 10
reset:
  description: 在未检测到新动态后重置状态的时间。
  required: false
  type: integer
  default: 20
repeat:
  description: 在 *repeat_time* 内需要检测到多少个事件才触发动态，0 表示禁用重复。
  required: false
  type: integer
  default: 0
repeat_time:
  description: 触发动态前 *repeat* 个事件需要发生的时间跨度，0 秒表示禁用。
  required: false
  type: integer
  default: 0
extra_arguments:
  description: 传递给 `ffmpeg` 的额外选项，例如视频降噪滤镜。
  required: false
  type: string
```

要试验这些值（changes/100 即 `ffmpeg` 中的场景值）：

```bash
ffmpeg -i YOUR_INPUT -an -filter:v select=gt(scene\,0.1) -f framemd5 -
```

如果您在使用此传感器时遇到问题，请参阅[故障排除部分](/home-assistant/integrations/ffmpeg/#troubleshooting)。

### 提示

- 仅在自定义区域内使用动态检测，配合[裁剪滤镜](https://ffmpeg.org/ffmpeg-filters.html#crop)：

```yaml
extra_arguments: -filter:v "crop=100:100:12:34"
```

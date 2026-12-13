---
title: ONVIF
ha_release: 0.47
ha_domain: onvif
ha_integration_type: device
ha_category:
  - Cameras
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@jterrace'
ha_platforms:
  - binary_sensor
  - button
  - camera
  - diagnostics
  - event
  - sensor
  - switch
description: 关于如何在 Home Assistant 中集成 ONVIF 摄像头的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# ONVIF

**ONVIF** 集成 允许您在 Home Assistant 中使用符合 [ONVIF](https://www.onvif.org/) Profile S 标准的设备。这需要已配置 [`ffmpeg` 集成](/home-assistant/integrations/ffmpeg/)。

## 配置

要将 ONVIF device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=onvif)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=onvif) 按钮。

- 搜索 **ONVIF** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

:::tip
建议您在设备上专门为 Home Assistant 创建一个用户。对于当前的所有功能，创建一个标准用户即可。
:::

### 配置说明

大多数 ONVIF 设备支持多个音频/视频配置文件（profile）。每个配置文件提供不同的图像质量，或者在 NVR 的情况下，对应单独连接的摄像头。此集成会为所有视频编码设置为 H.264 的兼容配置文件添加实体。通常，第一个配置文件具有最高质量，并且是默认使用的配置文件。不过，您可能希望使用较低质量的图像。您可以通过 Home Assistant 用户界面禁用不需要的实体。

## 选项

要为 ONVIF 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 ONVIF 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此设备的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/device-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

| 选项 | 描述 |
| -------| ----------- |
| RTSP 传输机制 | RTSP 传输协议。可选选项有：`tcp`、`udp`、`udp_multicast`、`http`。 |
| 额外 FFmpeg 参数 | 传递给 `ffmpeg` 的额外选项，例如图像质量或视频滤镜选项。更多详情请参阅 [`ffmpeg` 集成](/home-assistant/integrations/ffmpeg)。 |
| 使用挂钟时间作为时间戳 | 重写摄像头的时间戳。这可能有助于解决 Wi-Fi 摄像头或某些品牌摄像头（例如 EZVIZ）的播放或崩溃问题。 |
| 启用 Webhooks | 如果设备支持通过 Webhook 进行通知，集成将尝试设置 Webhook。禁用此选项可强制回退到尝试 PullPoint（如果设备支持）。 |

#### 快照

某些摄像头在较大的流尺寸下无法生成可用的快照。

默认情况下，集成只会为第一个 H264 配置文件启用摄像头实体。如果您无法获得可用的快照：

- 如果其他配置文件还有可用的摄像头实体，请尝试启用这些实体。
- 将 `额外 FFmpeg 参数` 设置为 `-pred 1 -ss 00:00:05 -frames:v 1`，使快照在流开始 5 秒后拍摄。

### 支持的事件和传感器

此集成使用 ONVIF pullpoint 订阅 API 将事件处理为实体，并自动添加到 Home Assistant。下面列出了当前支持的事件主题及其创建的实体。

为帮助开发此集成，请为 `homeassistant.components.onvif` 启用 `info` 级别日志记录，并在 GitHub 上为任何显示 _"No registered handler for event"_ 的消息创建 issue。

| 主题 | 实体类型 | 设备类别 | 描述 |
|----------|-------------|--------------|-------------|
| 移动报警 | 二进制传感器 | 移动 | 通用移动报警。 |
| 区域检测 | 二进制传感器 | 移动 | 多边形区域检测，判断场景中的每个对象是在多边形内部还是外部。 |
| 单元移动检测 | 二进制传感器 | 移动 | 基于单元的移动检测，通过在视频源上放置网格并检测变化来确定。 |
| 人形检测 | 二进制传感器 | 移动 | 通过摄像头端识别算法检测人形。 |
| 移动区域检测器 | 二进制传感器 | 移动 | 检测指定移动区域内的任何移动。该规则针对由多边形定义的区域进行配置。 |
| 检测到声音 | 二进制传感器 | 声音 | 设备检测到声音。 |
| 数字输入 | 二进制传感器 | 无 | 设备上的数字输入被触发。已知 Amcrest 在 AD410 上将其用作门铃按钮。 |
| 继电器触发 | 二进制传感器 | 无 | 设备继电器输出被触发。 |
| 图像过于模糊 | 二进制传感器 | 故障 | 设备报告图像模糊。 |
| 图像过暗 | 二进制传感器 | 故障 | 设备报告图像过暗。 |
| 图像过亮 | 二进制传感器 | 故障 | 设备报告图像过亮。 |
| 全局场景变化 | 二进制传感器 | 故障 | 设备报告大部分视频内容发生变化。原因可能是摄像头移动或遮挡等破坏行为。 |
| 破坏检测器 | 二进制传感器 | 故障 | 检测对图像传感器的任何破坏行为。 |
| 存储故障 | 二进制传感器 | 故障 | 设备存储故障。 |
| 录制任务状态 | 二进制传感器 | 无 | 设备是否正在主动录制。 |
| 越线检测 | 事件 | 移动 | 有对象越过了已配置的线。目前支持 Ajax 摄像头。 |
| 处理器使用率 | 传感器 | 百分比 | 设备处理器使用率。 |
| 上次重启 | 传感器 | 时间戳 | 设备上次重启的时间。 |
| 上次重置 | 传感器 | 时间戳 | 设备上次重置的时间。 |
| 上次时钟同步 | 传感器 | 时间戳 | 设备时钟上次同步的时间。 |
| 上次备份 | 传感器 | 时间戳 | 上次获取设备配置备份的时间。 |

事件实体没有开或关状态。每当设备报告该事件时，实体会将其状态更新为上次触发的时间，并将其 `event_type` 属性设置为 `triggered`。要在自动化中使用事件实体，请将其选为目标，选择[**收到事件**触发器](/home-assistant/triggers/event.received/)，并选择 `triggered` 事件类型。

如果您在使用此传感器时遇到问题，请参阅[故障排除部分](/home-assistant/integrations/ffmpeg/#troubleshooting)。

### 支持的开关

此集成使用 ONVIF 辅助命令和成像服务，通过开关实体向摄像头发送某些设置和信息。下面列出了当前支持的开关。

| 名称 | 实体名称 | 描述 |
|----------|-------------|-------------|
| 红外灯  | `ir_lamp` |  通过 `IrCutFilter` ONVIF 成像设置打开和关闭红外灯。 |
| 自动对焦  | `autofocus` |  通过 `AutoFocusMode` ONVIF 成像设置打开和关闭自动对焦。 |
| 雨刷  | `wiper` |  通过 `Wiper` ONVIF 辅助命令打开和关闭镜头雨刷。 |

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 故障排除

### 症状：错误消息："No usable cameras were found"（未找到可用的摄像头）

ONVIF 集成显示错误消息 "No usable cameras were found"。

#### 解决方法

更新摄像头配置，使其至少输出一个 H.264 格式（而非 H.265）的视频流。一种做法是将辅助流设置为 H.264，同时将主流保留为默认的 H.265。

#### 原因

许多较新的摄像头，尤其是那些分辨率较高、能从 H.265 改进的视频编码中受益的摄像头，默认支持 H.265 (HEVC)，而 ONVIF 集成在查找摄像头时寻找的是 H.264 (AVC) 视频流。

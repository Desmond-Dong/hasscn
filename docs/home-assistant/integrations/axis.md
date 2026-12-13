---
title: Axis
ha_release: 0.45
ha_domain: axis
ha_integration_type: device
ha_category:
  - Cameras
  - Doorbells & intercoms
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@Kane610'
ha_platforms:
  - binary_sensor
  - camera
  - diagnostics
  - event
  - light
  - switch
description: Axis Communications 网络设备与 Home Assistant 之间的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Axis

[Axis Communications](https://www.axis.com/) 设备包括监控摄像头、扬声器、门禁控制以及其他与安全相关的联网硬件。事件 API（Event API）适用于固件 5.50 及更高版本。

## 配置

要将 Axis device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=axis)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=axis) 按钮。

- 搜索 **Axis** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

:::tip
建议您在 Axis 设备上专门为 Home Assistant 创建一个用户。对于传感器功能，创建具有查看者权限的用户就足够了。如果您需要额外的功能控制，则需要管理员权限。
:::

## 调试集成

如果您在使用设备或集成时遇到问题，可以将调试打印信息添加到日志中。

```yaml
logger:
  default: info
  logs:
    axis: debug
    homeassistant.components.axis: debug
```

### 故障排除

如果您遇到问题并希望报告问题，请始终先确保您使用的是最新的 [Axis OS 版本](https://www.axis.com/support/firmware)。

### 发现过程故障排除

如果您的设备未被发现。请在摄像头上转到 **System Options** > **Advanced** > **Plain Configuration**。将下拉框改为 `network`，并点击 `Select Group`。如果 `Network Interface I0 ZeroConf` 包含 `169.x.x.x` IP 地址，请取消勾选此部分中 `Enabled` 旁边的复选框，然后点击 `Save`。

### 完整集成需要互联网访问

如果 Axis 设备没有互联网访问，Home Assistant 可能只显示摄像头流。其他实体（例如传感器和输出控制）可能不会出现。为确保所有设备功能可用，请确保摄像头在初始设置期间具有互联网访问。

### 报告问题

在创建详细描述与集成相关问题的 issue 时，请务必分享设备型号和固件，并准备好日志。日志可能包含敏感信息，因此在分享前请务必仔细检查。

## 二进制传感器

支持以下传感器类型：

- 移动侦测（Fence guard/Loitering guard/Motion guard/Object analyzer/VMD3/VMD4）
- 被动红外移动侦测
- 声音侦测
- 白天/夜间模式
- 输入和受监控输入

## 摄像头

Axis 摄像头平台可通过集成选项进行配置。可用选项（取决于设备）包括选择要使用的流配置文件和要显示的视频源。

### 流配置文件

流配置文件由分辨率、帧率和压缩等设置组成，并在设备上进行配置。
如果此设置被禁用（默认），将使用摄像头的默认流设置。

### 视频源

视频源（视图区域）定义了摄像头传感器的一个子区域，通常是更关注的区域。可以在设备上配置其他视图区域。
如果此设置被禁用（默认），将使用摄像头的默认源。

## 事件

Axis I8116-E 对讲机通过 **门铃** 事件实体提供支持。当按下门铃按钮时会触发此事件实体，允许您创建自动化或通知来响应门铃活动。

## 灯

控制连接到设备的红外 LED 灯的亮度和状态。

## 开关

支持以下可控端口类型：

- 输出
- 继电器

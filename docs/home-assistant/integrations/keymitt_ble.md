---
title: Keymitt MicroBot Push
ha_release: 2022.10
ha_domain: keymitt_ble
ha_integration_type: device
ha_category:
  - Buttons & remotes
ha_iot_class: Assumed State
ha_config_flow: true
ha_codeowners:
  - '@spycle'
ha_platforms:
  - switch
description: 设置 MicroBot Push 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Keymitt MicroBot Push

此集成允许您在本地控制 MicroBot Push（此前由 Naran 制造，现归 Keymitt 品牌）。

## 前提条件

要使用此集成，必须在运行 Home Assistant 的设备上设置好可用的 [Bluetooth](/home-assistant/integrations/bluetooth)。不需要 Naran/Keymitt 网关。

在添加到 Home Assistant 之前，设备需要处于配对模式。要重置 MicroBot Push，请将其关闭后再打开，并在 LED 呈红色时立即按住推送按钮。大约 5 秒后，LED 会快速闪烁，此时松开按钮。如果配对模式已成功激活，LED 将闪烁蓝光。

如果您有多个设备，则需要知道设备的 BTLE MAC 地址以区分它们。

设备不能保持与 MicroBot 应用程序的配对状态，此集成才能正常工作。它们将专门与 Home Assistant 配对。

## 配置

要将 Keymitt MicroBot Push device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=keymitt_ble)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=keymitt_ble) 按钮。

- 搜索 **Keymitt MicroBot Push** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 支持的设备

此集成仅适用于 MicroBot Push。不支持 Keymitt 锁。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 错误代码和故障排除

一旦 [Bluetooth](/home-assistant/integrations/bluetooth/) 集成启用并正常工作，该集成将自动发现设备。

由于设备在长时间无活动后会进入深度睡眠，在极端情况下响应时间可能长达一分钟。通常情况下会快得多。

<details>
<summary>配对失败</summary>

请确保您的设备已通电、在范围内并处于配对模式。按下 MicroBot Push 上的按钮使其退出深度睡眠也可能有所帮助。

</details>

<details>
<summary>未找到未配置的设备</summary>

请确保您的设备已通电、在范围内并处于配对模式。按下 MicroBot Push 上的按钮使其退出深度睡眠也可能有所帮助。

</details>

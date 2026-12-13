---
title: Aranet
ha_release: 2022.12
ha_domain: aranet
ha_integration_type: device
ha_category:
  - Air quality
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@aschmitz'
  - '@thecode'
  - '@anrijs'
ha_platforms:
  - sensor
description: 将 Aranet 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Aranet

将 [Aranet](https://aranet.com/) 设备集成到 Home Assistant。

## 配置

要将 Aranet device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=aranet)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=aranet) 按钮。

- 搜索 **Aranet** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

一旦 [Bluetooth](/home-assistant/integrations/bluetooth) 集成启用并正常工作，Aranet 集成将自动发现设备。

## 支持的设备

- [Aranet2](https://aranet.com/products/aranet2/)
- [Aranet4](https://aranet.com/products/aranet4/)
- [Aranet Radiation](https://aranet.com/products/aranet-radiation-sensor/)
- [Aranet Radon Plus](https://aranet.com/products/aranet-radon-sensor)
- [Aranet Radon One](https://aranet.com/en/home/products/aranet-radon-one-green)

  Aranet 集成要求您的 Aranet 设备已更新至至少 1.2.0 版本的固件，并启用了“Smart Home integration”功能。这两项操作均可在 Android 和 iOS 上的 Aranet Home 移动应用的设置部分完成。

## 数据更新

Aranet 集成不会连接到您的设备。它监听设备在启用 **Smart Home integration** 功能时广播的蓝牙广播，并在每次接收到新的广播时更新传感器。

由于数据是由设备推送的，Home Assistant 仅在设备位于 [Bluetooth](/home-assistant/integrations/bluetooth) 适配器或代理的范围内时才会接收到测量数据。当设备超出范围时，其传感器将变为不可用。

## 已知限制

该集成不会导入存储在设备上的测量历史记录。在设备超出范围期间或 Home Assistant 未运行期间采集的测量数据，不会在连接恢复后进行回填，而是在历史记录中显示为空白。这与 Aranet Home 应用不同，后者在重新连接到设备时会下载存储的测量数据。

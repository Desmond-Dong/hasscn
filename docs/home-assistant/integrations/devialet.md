---
title: Devialet
ha_release: 2023.11
ha_domain: devialet
ha_integration_type: device
ha_category:
  - Speakers & audio
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@fwestenberg'
ha_platforms:
  - diagnostics
  - media_player
description: 将 Devialet 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Devialet

**Devialet** 集成允许您从 Home Assistant 控制 [Devialet](https://www.devialet.com) 无线音箱。

:::important
- 对于立体声设置，只需配置其中一个音箱即可。
- 请确保您的 Devialet 固件版本为 2.16.1 或更高版本，否则部分功能可能无法正常工作。
- 强烈建议为您的音箱分配固定的 IP 地址。
:::

## 配置

要将 Devialet device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=devialet)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=devialet) 按钮。

- 搜索 **Devialet** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 已测试的型号

已知支持的设备：

- Phantom I
- Phantom II

## 关闭设备

媒体播放器的 `turn off` 按钮和 `media_player.turn_off` 动作将关闭指定系统中的所有设备。退出 OFF 模式只能通过按下每台设备上的物理按钮来实现。

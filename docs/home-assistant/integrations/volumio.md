---
title: Volumio
ha_release: 0.41
ha_domain: volumio
ha_integration_type: device
ha_category:
  - Speakers & audio
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@OnFreund'
ha_platforms:
  - media_player
description: 如何设置 Volumio 媒体播放器集成 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Volumio

**Volumio** 集成 集成允许您从 Home Assistant 控制 [Volumio](https://volumio.org/) 媒体播放器。

## 配置

要将 Volumio device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=volumio)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=volumio) 按钮。

- 搜索 **Volumio** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

:::note
Volumio 2.799 及更早版本在手动配置时没有唯一 ID，因此您将无法重命名您的 实体 实体或将设备添加到区域。如果自动发现对您不起作用，建议在配置之前先升级 Volumio。
:::

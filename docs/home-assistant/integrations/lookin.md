---
title: LOOKin
ha_release: 2021.11
ha_domain: lookin
ha_integration_type: hub
ha_category:
  - Buttons & remotes
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@ANMalko'
  - '@bdraco'
ha_platforms:
  - climate
  - light
  - media_player
  - sensor
description: 关于如何将 LOOKin 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# LOOKin

将 LOOKin 设备集成到 Home Assistant 中。

[LOOKin](https://look-in.club/devices) 专注于提供可通过本地 API 集成、无需互联网即可使用的设备。

### 支持的设备

[LOOKin Remote2](https://look-in.club/store/remote2)：无需互联网的 Wi-Fi+红外智能家居控制器

## 配置

要将 LOOKin hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=lookin)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=lookin) 按钮。

- 搜索 **LOOKin** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

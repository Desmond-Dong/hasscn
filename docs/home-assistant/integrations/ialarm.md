---
title: Antifurto365 iAlarm
ha_release: 2021.5
ha_domain: ialarm
ha_integration_type: device
ha_category:
  - Alarm systems
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@RyuzakiKK'
  - '@bigmoby'
ha_platforms:
  - alarm_control_panel
description: 将 iAlarm 报警系统集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Antifurto365 iAlarm

**iAlarm** 集成 提供与 [Antifurto365](https://www.antifurtocasa365.it/) iAlarm 报警系统的连接，并且已确认也可与 Meian 和 Emooluxr 品牌的报警系统配合使用。
最新的 iAlarm-XR 报警系统不受支持。

该平台支持以下操作：

- `alarm_control_panel.alarm_arm_away`
- `alarm_control_panel.alarm_arm_home`
- `alarm_control_panel.alarm_disarm`

## 配置

要将 Antifurto365 iAlarm device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ialarm)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ialarm) 按钮。

- 搜索 **Antifurto365 iAlarm** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

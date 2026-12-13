---
title: Worldclock
ha_release: pre 0.7
ha_domain: worldclock
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_integration_type: service
ha_category:
  - Calculate a value
ha_iot_class: Local Push
ha_quality_scale: internal
ha_config_flow: true
ha_codeowners:
  - '@fabaff'
ha_platforms:
  - sensor
description: 在 Home Assistant 中集成世界时钟（Worldclock）的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Worldclock

**世界时钟**（Worldclock）集成仅用于显示其他时区的当前时间。

## 配置

要将 Worldclock service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=worldclock)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=worldclock) 按钮。

- 搜索 **Worldclock** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Timezone`**：从列表中选择一个有效的时区。
- **`Name`**：传感器的名称，例如城市名。
- **`Time format`**：时间格式，默认为 "%H:%M"，表示小时和分钟。

有关有效的时区，请查看 [Wikipedia 概览](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)中的 **TZ** 列。

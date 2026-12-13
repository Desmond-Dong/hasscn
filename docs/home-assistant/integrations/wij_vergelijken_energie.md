---
title: 我们比较能源
ha_categories:
  - energy.meters_monitoring
ha_release: 2026.12
ha_domain: wij_vergelijken_energie
ha_integration_type: virtual
ha_supporting_domain: earn_e_p1
ha_supporting_integration: EARN-E P1 Meter
ha_codeowners:
  - '''@Miggets7'''
ha_config_flow: true
ha_platforms:
  - sensor
ha_iot_class: Local Push
ha_dhcp: true
description: 通过 EARN-E P1 Meter 集成连接您的 Wij Vergelijken Energie 能源监测器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 我们比较能源

Home Assistant 对 我们比较能源 设备的支持由
[EARN-E P1 Meter](/home-assistant/integrations/earn_e_p1)
集成提供。

我们比较能源 设备要么是贴牌设备，要么是共享相同通信协议的设备，因此可以通过
[EARN-E P1 Meter](/home-assistant/integrations/earn_e_p1)
集成来使用它们。

## 配置

要将 我们比较能源 集成 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=earn_e_p1)

我们比较能源 可以被 Home Assistant 自动发现。如果发现了一个实例，
它将显示为 **已发现**。然后您就可以立即进行设置。

<details>
<summary>手动配置步骤</summary>

如果没有被自动发现，别担心！您可以设置一个
手动集成条目：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=earn_e_p1) 按钮。

- 搜索 **我们比较能源** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 使用信息

有关如何在 Home Assistant 中使用 我们比较能源 的更多文档，请参阅
[EARN-E P1 Meter 集成文档页面](/home-assistant/integrations/earn_e_p1)。

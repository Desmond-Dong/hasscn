---
title: Fast.com
ha_release: 0.88
ha_domain: fastdotcom
ha_integration_type: service
ha_category:
  - Monitoring
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@rohankapoorcom'
  - '@erwindouna'
ha_platforms:
  - diagnostics
  - sensor
description: 如何在 Home Assistant 中集成 Fast.com。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Fast.com

**Fast.com** 集成 使用 [Fast.com](https://fast.com/) 网络服务来测量网络带宽性能。

:::note
目前，Fast.com 集成仅支持测量下载带宽。
如果您想测量下载以外的带宽指标（例如 ping 和上传），请使用 [Speedtest.net](/home-assistant/integrations/speedtestdotnet) 集成。
:::

启用此集成后将自动创建 Fast.com 传感器。

默认情况下，每小时会运行一次测速。用户可以通过 `homeassistant.update_entity` 动作手动运行测速。

## 配置

要将 Fast.com service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=fastdotcom)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=fastdotcom) 按钮。

- 搜索 **Fast.com** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 注意事项

- 在 Raspberry Pi 3 或更旧的设备上运行时，最大速度会受到其 100 Mbit/s 网卡的限制。
- 传感器将返回 15 秒测试期间测得的最大速度。
- 测速会根据您的网速消耗数据流量。如果您的互联网连接带宽有限，请务必考虑这一点。

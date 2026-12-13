---
title: Tautulli
ha_release: 0.82
ha_domain: tautulli
ha_integration_type: hub
ha_category:
  - TV & streaming
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@ludeeus'
  - '@tkdrob'
ha_platforms:
  - sensor
description: 在 Home Assistant 中设置 Tautulli 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Tautulli

**Tautulli** 集成 将监控指定 [Tautulli 服务器][tautulli] 上的活动。它会创建一个传感器，以当前活动流的数量作为状态。如果点击该传感器查看更多详情，它将显示更多统计数据。

## 设置

要找到你的 `api_key`，请打开 Tautulli 网页界面，导航到 `Settings`，然后进入 `Web interface`。`api_key` 将位于该页面的底部。

## 配置

要将 Tautulli hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tautulli)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tautulli) 按钮。

- 搜索 **Tautulli** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

默认提供以下统计数据：

- LAN 带宽
- 直接播放（direct play）数量
- 直接串流（direct stream）数量
- 串流数量
- 最热门电影
- 最热门电视节目
- 最热门用户
- 总带宽
- 转码数量
- WAN 带宽

[tautulli]: https://tautulli.com

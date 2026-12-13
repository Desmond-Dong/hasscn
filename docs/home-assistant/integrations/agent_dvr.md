---
title: Agent DVR
ha_release: 0.110
ha_domain: agent_dvr
ha_integration_type: hub
ha_category:
  - Cameras
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@ispysoftware'
ha_platforms:
  - alarm_control_panel
  - camera
description: 从 Home Assistant 访问和控制 Agent DVR。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Agent DVR

[Agent DVR](https://www.ispyconnect.com/download.aspx/) 是一款适用于 Windows 10、Mac 和 Linux 的免费* 软件 DVR 解决方案。Agent DVR 作为服务或控制台应用程序运行，可以访问和控制大量第三方摄像头，并具备高级移动侦测功能，包括用于物体识别的 DeepStack 集成。iSpyConnect 网站提供安全的（SSL）远程访问，无需端口转发。

你可以通过集成使用服务器的 IP 地址和端口添加 Agent DVR，例如：`http://192.168.1.3:8090/`。如果你在 Agent DVR 服务器配置中开启了“Protect API”，可以提供用户名和密码作为 URL 的一部分，例如：`http://username:password@192.168.1.3:8090`。

## Agent DVR 应用

在 Home Assistant OS 上，你也可以在同一台机器上将 Agent DVR 作为应用运行：

[![Open **Add-on** in your Home Assistant instance.](https://my.home-assistant.io/badges/supervisor_addon.svg)](https://my.home-assistant.io/redirect/supervisor_addon/)

当应用运行时，Home Assistant 会发现它，并在 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下将 **Agent DVR** 显示为 **已发现**。选择 **添加** 进行设置；无需输入主机或端口。

## 配置

要将 Agent DVR hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=agent_dvr)

Agent DVR 可以被 Home Assistant 自动发现。如果发现了一个实例，
它将显示为 **已发现**。然后您就可以立即进行设置。

<details>
<summary>手动配置步骤</summary>

如果没有被自动发现，别担心！您可以设置一个
手动集成条目：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=agent_dvr) 按钮。

- 搜索 **Agent DVR** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

:::important
请确保使用 Agent DVR v2.6.1.0 及以上版本
:::

## 报警控制面板

报告当前报警状态，并可用于布防和撤防系统。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

Agent DVR 摄像头还支持标准的[摄像头动作](/home-assistant/integrations/camera/#list-of-actions)，例如打开或关闭摄像头以及切换移动侦测。

## Iframe

- 使用网页卡片，你可以将 Agent DVR 查看器直接嵌入 Home Assistant。只需将其指向[Agent DVR Web 应用](https://www.ispyconnect.com/app/)

<p class='img'>
<img src='/home-assistant/images/screenshots/agent_dvr.jpg' />
</p>

*Agent 通过订阅服务提供额外服务，例如安全的远程访问（无需端口转发）和云上传。

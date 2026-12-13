---
title: UpCloud
ha_release: 0.65
ha_domain: upcloud
ha_integration_type: service
ha_category:
  - Cloud & developer tools
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@scop'
ha_platforms:
  - binary_sensor
  - switch
description: 如何在 Home Assistant 中集成 UpCloud 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# UpCloud

**UpCloud** 集成 集成允许您从 Home Assistant 访问 [UpCloud](https://upcloud.com/) 服务器的信息。

目前 Home Assistant 支持以下设备类型：

- [二进制传感器](#binary-sensor)
- [开关](#switch)

## 设置

在您的 [UpCloud 控制面板](https://hub.upcloud.com/) 中设置 API 用户凭据。

## 配置

要将 UpCloud service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=upcloud)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=upcloud) 按钮。

- 搜索 **UpCloud** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 二进制传感器

系统会为所有发现的服务器设置一个二进制传感器 实体 实体。

## 开关

系统会为所有发现的服务器设置一个开关 实体 实体。您可以使用该开关来控制（启动/停止）它们。

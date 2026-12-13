---
title: Bond
ha_release: 0.113
ha_domain: bond
ha_integration_type: hub
ha_category:
  - Fans & ventilation
  - Buttons & remotes
  - Blinds & curtains
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@bdraco'
  - '@prystupa'
  - '@joshs85'
  - '@marciogranzotto'
ha_platforms:
  - button
  - cover
  - diagnostics
  - fan
  - light
  - switch
description: 在 Home Assistant 中设置 Bond Bridge 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Bond

**Bond** 集成 集成允许您通过 [Bond Bridge](https://bondhome.io/) 控制家电设备。它可以复制您的射频（RF）遥控器。

支持的设备（请参阅下方的“要求”部分）：

- 吊扇
- 窗帘
- 壁炉

## 已测试的 Bond 设备

以下设备已在 Home Assistant 中测试并确认可以正常工作：

- Bond Bridge v1 (snowbird)
- Bond Bridge v2 (zermatt)
- Bond Bridge Pro (zermatt-pro)
- Smart By Bond Fans (breck)

## 前提条件

要在您的安装中使用 Bond 控制的设备，请从集成页面添加您的 Bond 主机地址和访问令牌（access token）。有关如何获取访问令牌的说明，请参阅 [Bond Local API](http://docs-local.appbond.com/#section/Getting-Started/Get-Device-Information) 文档，其中包含如何获取[设备的 IP 地址](http://docs-local.appbond.com/#section/Getting-Started/Finding-the-Bond-IP)的部分，您需要该 IP 地址才能获取访问令牌。

## 配置

要将 Bond hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=bond)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=bond) 按钮。

- 搜索 **Bond** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 要求

此集成支持固件版本为 v2.10.x 及以上的 Bond 网桥。
固件版本为 v2.9.x 及以下的 Bond 网桥将**无法**正常工作。请在添加此集成之前，先通过 Bond 应用升级您的固件。

## BPUP 支持（推送更新）

推送更新需要固件版本 2.10.8 或更新版本。对于低于 .8 的 2.10.x 版本，集成将回退到轮询方式。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

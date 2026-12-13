---
title: SimpleFin
ha_release: 2024.8
ha_domain: simplefin
ha_integration_type: service
ha_category:
  - Finance
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@scottg489'
  - '@jeeftor'
ha_platforms:
  - binary_sensor
  - sensor
description: SimpleFIN 集成（integration）的个人财务使用说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# SimpleFin

[SimpleFIN](http://simplefin.org) 允许用户共享只读的财务数据。这是一项付费服务，不过价格相当实惠（每月 1.50 美元）。

## 配置

要将 SimpleFin service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=simplefin)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=simplefin) 按钮。

- 搜索 **SimpleFin** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 设置指南

在 SimpleFIN 界面中，你可以创建一个 **Claim Token**（认领令牌），这是一种一次性令牌，可以兑换为 **Access URL**（访问 URL）。你可以输入 **Claim Token** 或 **Access URL** 作为此集成的配置项。

### 账户与设备

每个 `account` 都会在 Home Assistant 中设置为一个设备（device），并包含以下传感器（sensor）：

|传感器|描述|
|-------|---------------|
|Age| 此传感器显示 SimpleFin API 上次获取数据的时间 |
|Balance|账户余额|
|Problem| 二进制传感器，指示账户同步是否可能存在问题 |

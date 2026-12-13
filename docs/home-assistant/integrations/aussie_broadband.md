---
title: Aussie Broadband
ha_release: 2022.2
ha_domain: aussie_broadband
ha_integration_type: service
ha_category:
  - Computers & network
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@nickw444'
  - '@Bre77'
ha_platforms:
  - diagnostics
  - sensor
description: 如何在 Home Assistant 中集成 Aussie Broadband 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Aussie Broadband

**Aussie Broadband** 集成 集成通过 Aussie Broadband API 显示各种服务指标。

## 前提条件

您必须拥有一个 [My Aussie Broadband](https://my.aussiebroadband.com.au) 账户，并且至少有 1 个有效的服务。

## 配置

要将 Aussie Broadband service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=aussie_broadband)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=aussie_broadband) 按钮。

- 搜索 **Aussie Broadband** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 实体

### 传感器

该集成将为与您的服务相关的各种指标创建传感器实体：

#### NBN/互联网服务
- 总用量
- 下载数据
- 上传数据
- 账单周期长度
- 账单周期剩余

#### 手机
- 数据用量
- 国内通话
- 手机通话
- 已发送短信
- 账单周期长度
- 账单周期剩余

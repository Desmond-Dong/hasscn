---
title: laundrify
ha_release: 2022.6
ha_domain: laundrify
ha_integration_type: hub
ha_category:
  - Laundry
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@xLarry'
ha_platforms:
  - binary_sensor
  - sensor
description: 在 Home Assistant 中集成 laundrify 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# laundrify

使用 [laundrify](https://laundrify.de/) WiFi 智能插座在 Home Assistant 中监控您的洗衣机或烘干机的状态。

该集成目前支持以下平台/实体（entity）：

- 二进制传感器
  - 洗涤周期（_运行中_/_未运行_）
- 传感器
  - 功率（最新测量值，单位为_瓦特_）
  - 能耗（总消耗量，单位为_千瓦时_）

## 生成授权码（Auth Code）

*需要 laundrify App v1.12.0 才能激活 Home Assistant 集成。*

该集成需要授权码（Auth Code）才能完成账户关联。打开 laundrify App，点击 `Home Assistant -> Integration aktivieren` 以生成您的授权码。

<p class='img'>
  <img src='/home-assistant/images/integrations/laundrify/generate-code.png' alt='Screenshot: generate an Auth Code in the laundrify App'>
</p>

您的授权码将在激活后 60 分钟内过期。请确保及时配置您的集成。

## 配置

要将 laundrify hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=laundrify)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=laundrify) 按钮。

- 搜索 **laundrify** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Code`**：可在 laundrify App 中获取的授权码（Auth Code）（见上文），例如 `123-456`。

---
title: AprilAire
ha_release: 2024.3
ha_domain: aprilaire
ha_integration_type: device
ha_category:
  - Thermostats & heating
  - Air purifiers & humidifiers
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@chamberlain2007'
ha_platforms:
  - climate
  - humidifier
  - select
  - sensor
description: 将 AprilAire 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# AprilAire

**AprilAire** 集成 允许您控制 AprilAire 温控器。

## 支持的型号

本集成支持 AprilAire [8800 系列家庭自动化 Wi-Fi 温控器](https://www.aprilaire.com/whole-house-products/thermostats/home-automation)和 [6000 系列 Wi-Fi 区域控制设备](https://www.aprilaire.com/whole-house-products/zone-control)，这些设备支持将温控器设置为自动化模式。已知有一些型号虽然以支持家庭自动化为卖点销售，但并不支持自动化模式，因此不受支持。

## 前提条件

要连接温控器，您需要启用自动化模式。这需要进入温控器上的承包商菜单（Contractor Menu），并将连接类型（Connection Type）更改为自动化（Automation）。由于具体操作步骤因型号而异，请查阅您所用型号的说明书。

## 配置

要将 AprilAire device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=aprilaire)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=aprilaire) 按钮。

- 搜索 **AprilAire** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 关于设备限制的注意事项

由于温控器的限制，同一设备一次只允许一个自动化连接（AprilAire 应用程序不受此限制，因为它使用单独的协议）。尝试同时多次连接同一温控器可能会导致各种问题，包括温控器失去响应并关机。如果发生这种情况，将温控器断电重启应可恢复其功能。

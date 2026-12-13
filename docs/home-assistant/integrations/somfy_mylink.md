---
title: Somfy MyLink
ha_release: 0.92
ha_domain: somfy_mylink
ha_integration_type: hub
ha_category:
  - Blinds & curtains
ha_iot_class: Assumed State
ha_config_flow: true
ha_codeowners:
  - '@sslivins'
ha_platforms:
  - cover
description: 将 Somfy MyLink 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Somfy MyLink

**Somfy MyLink** 集成 集成通过 `Synergy` API 作为兼容的 Somfy MyLink 网关的接口。它允许将 Somfy MyLink 平台中的卷帘（cover）添加到 Home Assistant。

## 前提条件

在设置集成之前，请先找到您的 Somfy MyLink 网关的 **System ID**（系统 ID）。

查找 System ID 的方法：

1. 打开 MyLink 手机应用。
2. 打开 **Integration**（集成）。
3. 选择任意一个非云服务的集成。
4. 记下其中显示的 **System ID**。在将集成添加到 Home Assistant 时需要用到此值。

## 配置

要将 Somfy MyLink hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=somfy_mylink)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=somfy_mylink) 按钮。

- 搜索 **Somfy MyLink** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

如果您的任何设备方向反了，可以在 **设置** > **设备与服务** > **Somfy MyLink** > **选项** 中进行调整。

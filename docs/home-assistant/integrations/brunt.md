---
title: Brunt Blind Engine
ha_release: 0.75
ha_domain: brunt
ha_integration_type: hub
ha_category:
  - Blinds & curtains
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@eavanvalkenburg'
ha_platforms:
  - cover
description: 在 Home Assistant 中设置 Brunt Blind Engine 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Brunt Blind Engine

**Brunt Blind Engine** 集成 集成允许您控制 [Brunt](https://www.brunt.co) 的 Blind Engine。要使用它，您需要一个 Brunt App 账户。所有注册到您账户的 Brunt Blind 设备都会自动添加到您的 Home Assistant 中，并使用通过 Brunt 应用为其设置的名称。

:::warning
此集成与 Brunt 无关联，它从移动应用的端点获取数据。使用风险自负。
:::

## 配置

要将 Brunt Blind Engine hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=brunt)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=brunt) 按钮。

- 搜索 **Brunt Blind Engine** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

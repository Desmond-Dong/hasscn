---
title: Orvibo
ha_release: 0.8
ha_domain: orvibo
ha_integration_type: device
ha_category:
  - Plugs & switches
ha_iot_class: Local Push
ha_config_flow: true
ha_platforms:
  - switch
description: 关于如何在 Home Assistant 中集成 Orvibo 插座的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Orvibo

:::caution
请注意，产品 ORVIBO Wi-Fi SMART SOCKET S20（LGS-20）因安全问题已被欧洲当局召回。更多信息请访问 [RAPEX 信息](https://ec.europa.eu/consumers/consumers_safety/safety_products/rapex/alerts/?event=viewProduct&reference=A12/1577/15&lng=en)。
:::

**Orvibo** 集成 集成（integration）允许您控制 Orvibo S20 Wi-Fi 智能插座。

## 配置

要将 Orvibo device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=orvibo)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=orvibo) 按钮。

- 搜索 **Orvibo** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

如果 Home Assistant 无法发现您的开关，您可以手动配置它们。

- **`Host`**：开关的主机名或 IP 地址（例如 192.168.1.2）。
- **`MAC address`**：开关的 MAC 地址。此字段为可选。如果省略，集成 集成将仅使用 Host 字段尝试发现并连接到开关。如果发现失败，则必须同时输入主机和 MAC 地址信息。

## 故障排除

发现功能要求 Home Assistant 和 Orvibo 开关位于同一网络子网中。此外，如果开关处于休眠模式，发现可能会失败。在这种情况下，请尝试切换开关状态或对开关重新上电。如果发现仍然失败，您可以手动配置开关。

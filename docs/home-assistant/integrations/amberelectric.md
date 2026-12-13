---
title: Amber Electric
ha_release: 2021.10
ha_domain: amberelectric
ha_integration_type: service
ha_category:
  - Energy prices
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@madpilot'
ha_platforms:
  - binary_sensor
  - sensor
description: 如何在 Home Assistant 中集成 Amber Electric 实时电价的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Amber Electric

[Amber](https://www.amber.com.au/) 是一家澳大利亚电力零售商，提供批发电价访问。客户可以监控批发价格，并将能源使用转移到更便宜、更环保的时段。这能为他们节省开支，并支持澳大利亚向更多可再生能源转型。客户还可以按波动的价格出售未使用的电力。这与其他批发供应商不同，后者的售电价格会根据电网需求而变化。

使用 **Amber Electric** 集成，客户可以更进一步——根据实时电价和预测，设置设备自动将能源使用转移到更便宜、更环保的时段。

## 获取 API 密钥

要使用此 集成，您需要生成一个 API 密钥。

1. 登录您的 [Amber 账户](https://app.amber.com.au)
2. 点击 _Settings_
3. 启用 _Developer Mode_
4. 点击 _Generate API Key_
5. 为您的 API 密钥取一个容易记住的名称（例如 Home Assistant）
6. 复制生成的代码。注意：重新加载页面后它就会消失，因此请务必记下来！

## 配置

要将 Amber Electric service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=amberelectric)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=amberelectric) 按钮。

- 搜索 **Amber Electric** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 集成的工作方式

价格分为三种通道类型：

- **General** - 这是记录您灯光和电器所有用电量的通道
- **Controlled Load** - 一种特殊通道，仅在非高峰时段激活。电热水系统通常连接到受控负载通道。
- **Feed In** - 记录太阳能板和电池输出电力的通道。

它为每种通道类型公开以下 传感器：

- **Price** - 您当前的电价，单位为 $/kWh
- **Forecast** - 未来 12 小时的预测价格
- **Descriptor** - 价格的描述。如果您想创建一个与应用程序匹配的 Amber 灯，这会很有用。可能的值：`extremely_low`、`very_low`、`low`、`neutral`、`high` 和 `spike`。

还有两个额外的传感器：

- **Price Spike** - 一个二进制传感器，指示当前价格是否超过 $3/kWh。
- **Renewables** - 当前电网中可再生能源的百分比。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

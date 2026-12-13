---
title: WattTime
ha_release: 2021.10
ha_domain: watttime
ha_integration_type: service
ha_category:
  - Energy
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@bachya'
ha_platforms:
  - diagnostics
  - sensor
description: 在 Home Assistant 中设置 WattTime 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# WattTime

**WattTime** 集成 允许用户从 [WattTime](https://www.watttime.org) 获取某个经纬度的实时排放数据。

## 注册账户

在设置此集成之前，您需要一个 WattTime 账户。注册通过 [WattTime API](https://docs.watttime.org/) 完成。最简单的注册方式是在命令行中使用 cURL：

```bash
curl -X "POST" "https://api.watttime.org/register" \
     -H 'Content-Type: application/json' \
     -d '{
       "username": "<USERNAME>",
       "password": "<PASSWORD>",
       "email": "<EMAIL>",
       "org": "<ORG>"
     }'
```

`org` 的值可以是任意内容，无需代表真实的组织。

## 配置

要将 WattTime service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=watttime)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=watttime) 按钮。

- 搜索 **WattTime** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 传感器

:::note
可用的传感器取决于您拥有的 WattTime 订阅类型。您可以通过[他们的网站](https://www.watttime.org/contact/)联系 WattTime 升级您的订阅。
:::

| 名称                                  | 订阅级别 | 含义                                                                                                     |
| ------------------------------------- | ------------------ | ----------------------------------------------------------------------------------------------------------- |
| Marginal Operating Emissions Rate     | Pro                | 当前测得的每兆瓦时（MWh）二氧化碳磅数                                                         |
| Relative Marginal Emissions Intensity | All                | 过去两周内观测到的最低（最清洁）与最高 MOER 值之间的百分比 |

您可以在 [WattTime API 文档](https://docs.watttime.org/)和 [WattTime 解决方案页面](https://watttime.org/solutions/load-shifting/)上了解更多关于 WattTime 收集的数据的信息。

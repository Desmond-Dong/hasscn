---
title: Apple WeatherKit
ha_release: 2023.10
ha_domain: weatherkit
ha_integration_type: service
ha_category:
  - Forecasts
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@tjhorner'
ha_platforms:
  - sensor
  - weather
description: 如何在 Home Assistant 中设置 Apple WeatherKit 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Apple WeatherKit

**Apple WeatherKit** 集成 从 Apple Weather 获取当前天气和预报（逐小时和每日）。由于 Apple 收购了 Dark Sky 并将其技术整合到了自己的天气服务中，对于之前使用 Dark Sky API 的用户来说，它是最直接的替代品。

Home Assistant 目前支持以下设备类型：

- 天气
- 传感器

## 前提条件

使用此 集成 需要一个[付费的 Apple Developer Program 账户](https://developer.apple.com/support/compare-memberships/)。

## 配置

要将 Apple WeatherKit service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=weatherkit)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=weatherkit) 按钮。

- 搜索 **Apple WeatherKit** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

### 凭据

您需要获取相应的凭据，用于连接 Apple WeatherKit。我们需要在您的 Apple Developer 账户中注册一些内容：

1. 在您的 Apple Developer 账户中，前往[证书、标识符与描述文件](https://developer.apple.com/account/resources/certificates/list)。
2. 在[密钥](https://developer.apple.com/account/resources/authkeys/list)部分，添加一个新密钥。
    1. 随意命名即可。
    2. 从列表中选择"WeatherKit"。
    3. 下载提供的 `.p8` 文件。这就是您的**私钥**。
    4. 记下**密钥 ID**。稍后需要用到。
3. 在[标识符](https://developer.apple.com/account/resources/identifiers/list)部分，添加一个新标识符。
    1. 从右上角的下拉菜单中选择"Services IDs"。
    2. 描述可随意填写。
    3. 对于标识符，Apple 建议使用反向 DNS 风格的名称，例如 `com.example.homeassistant`。
    4. 保存您所使用的标识符。这就是您的**服务 ID**。

既然您已经拥有全部凭据，现在就可以添加一个新的 WeatherKit 集成 条目了。使用之前的详细信息，其内容应类似于如下：

- **密钥 ID**：`ABC123DEFG`
- **服务 ID**：`com.example.homeassistant`
- **Apple 团队 ID**：`ABC123DEFG`
  - 此值可在 Apple Developer 网站的右上角找到。
- **私钥**：`-----BEGIN PRIVATE KEY----- [...]`
  - 在文本编辑器中打开您之前下载的 `.p8` 文件，并将_全部_内容复制到此字段中，包括首尾的标记行。

### 故障排除

如果您在设置 集成 时遇到问题，请确保满足以下条件：

- 您输入的密钥与 `.p8` 文件中显示的完全一致，包括首尾的标记行。
- 其他配置值中没有前导或尾随空格。

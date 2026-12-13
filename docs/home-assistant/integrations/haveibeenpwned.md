---
title: HaveIBeenPwned
ha_release: 0.31
ha_domain: haveibeenpwned
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Monitoring
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_platforms:
  - sensor
description: 将 HaveIBeenPwned 传感器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**HaveIBeenPwned** 集成 集成会创建传感器，用于检查 [haveibeenpwned](https://haveibeenpwned.com) 上被泄露的电子邮件账户。

## 配置

要使用此集成，您需要购买一个 API 密钥。请访问 HIBP 网站上的 [API 密钥页面](https://haveibeenpwned.com/API/Key) 进行购买。

## 配置

要启用此传感器，请将以下几行添加到您的 `configuration.yaml` 文件中。它会将每个指定的电子邮件地址列为一个传感器，显示该电子邮件账户的泄露次数。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry using cloud based emoncms
sensor:
  - platform: haveibeenpwned
    email:
      - your_email1@domain.com
      - your_email2@domain.com
    api_key: API_KEY
```

```yaml
email:
  description: 电子邮件地址列表。
  required: true
  type: list
api_key:
  description: HaveIBeenPwned API 密钥
  required: true
  type: string
```

## 泄露元数据

如果您的某个电子邮件账户被泄露，传感器将显示泄露元数据。它会列出您的电子邮件账户被泄露的网站标题，以及泄露数据的添加日期。这些数据按降序显示，因此状态属性 `breach 1` 将始终包含特定电子邮件账户最近一次已知的泄露（如果检测到任何泄露）。

<p class='img'>
  <img src='/home-assistant/images/integrations/haveibeenpwned/sensor.png' />
</p>

:::note
在 Home Assistant 启动时，传感器将扫描所有指定的电子邮件地址，每次泄露数据请求之间间隔 5 秒。在此次初始启动扫描之后，传感器将每 15 分钟仅扫描一个电子邮件账户，以防止滥用，并避免对“Have I been Pwned”服务造成过大压力，因为这些泄露数据几乎从不变化。
:::

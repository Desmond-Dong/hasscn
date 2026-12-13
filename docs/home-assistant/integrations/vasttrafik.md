---
title: Västtrafik
ha_release: 0.30
ha_domain: vasttrafik
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Public transport
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_platforms:
  - sensor
description: 在 Home Assistant 中集成瑞典出行时刻表数据的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Västtrafik** 集成 集成为您提供来自瑞典[Västtrafik](https://vasttrafik.se/)公共交通服务的哥德堡（Göteborg）大区出行详情。

您必须在[这里](https://developer.vasttrafik.se/applications)创建一个应用以获取 `key` 和 `secret`。请确保同时点击 `Prenumerera på nytt API` 并选择 API `Planera Resa v4` 来订阅该 API。

将数据添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: vasttrafik
    key: YOUR_API_KEY
    secret: YOUR_API_SECRET
    departures:
      - from: Musikvägen
```

```yaml
key:
  description: 访问您的 Västtrafik 账户所需的 API 密钥。
  required: true
  type: string
secret:
  description: 访问您的 Västtrafik 账户所需的 API 秘钥。
  required: true
  type: string
departures:
  description: 出行路线列表。
  required: true
  type: list
  keys:
    name:
      description: 路线名称。
      required: false
      type: string
    from:
      description: 起点站名称或 ID。
      required: true
      type: string
    heading:
      description: 终点站名称或 ID。
      required: false
      type: string
    lines:
      description: 仅考虑这些线路。
      required: false
      type: [list, string]
    delay:
      description: 延迟时间（分钟）。
      required: false
      type: string
      default: 0
```

数据来自 [Västtrafik](https://vasttrafik.se/)。

完整配置示例如下：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: vasttrafik
    key: YOUR_API_KEY
    secret: YOUR_API_SECRET
    departures:
      - name: Mot järntorget
        from: Musikvägen
        heading: Järntorget
        lines:
          - 7
          - GRÖN
        delay: 10
```

## 解决选错车站的问题

from/heading 的值可以使用车站的完整名称，例如 Musikvägen, Göteborg。

如果选择了错误的车站，可以改为提供车站 ID。为此，您首先需要获取车站 ID，可以通过 Västtrafik 的 [API-konsole](https://developer.vasttrafik.se/apis/13/v4)（使用 GET /locations/by-text）或使用 `curl` 来获取。

使用 `curl` 获取 ID 的步骤：

1. 登录 Västtrafik API 并前往[“Applikationer”](https://developer.vasttrafik.se/applications)
2. 点击“* Generera accesstoken”，然后点击“Kopiera”。
3. 执行以下 `curl` 命令，并根据需要替换“<ACCESS_TOKEN>”和“<STATION_NAME>”：

   ```shell
      curl -H "Authorization: Bearer <ACCESS_TOKEN>" "https://ext-api.vasttrafik.se/pr/v4/locations/by-text?q=<STATION_NAME>"
   ```

4. 在输出中找到名为“results”的键，在该键下您会找到一个站点列表。复制您所需站点的 ID（gid）并在配置中使用它。

```yaml
# Example configuration.yaml entry using station ID as departure and station name as destination
sensor:
  - platform: vasttrafik
    key: YOUR_API_KEY
    secret: YOUR_API_SECRET
    departures:
      - name: To the Iron Square \o/
        from: 9021014004870000
        heading: Järntorget
        delay: 0
```

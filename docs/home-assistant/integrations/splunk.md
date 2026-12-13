---
title: Splunk
ha_release: 0.13
ha_domain: splunk
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_integration_type: service
ha_category:
  - Web & data connectors
ha_iot_class: Local Push
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@Bre77'
ha_platforms:
  - diagnostics
description: 将事件记录到 Splunk。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

[Splunk](https://www.splunk.com/) 是一个用于搜索、监控和分析机器生成数据的数据平台。**Splunk** 集成 集成使用 [HTTP 事件收集器（HEC）](https://docs.splunk.com/Documentation/Splunk/latest/Data/UsetheHTTPEventCollector)功能，将所有 Home Assistant 状态变化发送到 Splunk 实例。

## 前提条件

- 一个可从 Home Assistant 通过网络访问的 Splunk 实例（版本 6.3 或更高）。
- 必须启用 HTTP 事件收集器（HEC）并创建令牌。要在 Splunk 中进行设置：
  1. 前往 **Settings**（设置）> **Data inputs**（数据输入）。
  2. 选择 **HTTP Event Collector**。
  3. 选择 **Global Settings**（全局设置），确保 HEC 已**启用**。
  4. 选择 **New Token**（新建令牌），并按照提示为 Home Assistant 创建令牌。
  5. 复制生成的令牌值，以便在下面的配置中使用。

## 配置

要将 Splunk service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=splunk)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=splunk) 按钮。

- 搜索 **Splunk** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Token`**：在您的 Splunk 实例中配置的 HTTP 事件收集器（HEC）令牌。
- **`Host`**：您的 Splunk 实例的主机名或 IP 地址。
- **`Port`**：您的 Splunk 实例上 HTTP 事件收集器的端口。
- **`Uses an SSL certificate`**：是否使用 HTTPS 连接到您的 Splunk 实例。
- **`Verify SSL certificate`**：是否验证您的 Splunk 实例的 SSL 证书。
- **`Name`**：发送到 Splunk 的友好主机名，用于替代 HTTP 事件收集器的名称。

## 过滤器

可选地，在您的 `configuration.yaml` 文件中添加以下几行，以过滤哪些实体被发送到 Splunk：

更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry with entity filter
splunk:
  filter:
    include_domains:
      - sensor
      - binary_sensor
```

```yaml
filter:
  description: 用于筛选包含在 Splunk 中或从 Splunk 中排除的实体的过滤器。默认为包含所有实体。([配置过滤器](#configuring-a-filter))
  required: false
  type: map
  keys:
    include_domains:
      description: 要包含的域。
      required: false
      type: list
    include_entity_globs:
      description: 包含所有匹配所列模式的实体（例如，`sensor.weather_*`）。
      required: false
      type: list
    include_entities:
      description: 要包含的实体。
      required: false
      type: list
    exclude_domains:
      description: 要排除的域。
      required: false
      type: list
    exclude_entity_globs:
      description: 排除所有匹配所列模式的实体（例如，`sensor.weather_*`）。
      required: false
      type: list
    exclude_entities:
      description: 要排除的实体。
      required: false
      type: list
```

### 配置过滤器

默认情况下，不会排除任何实体。要限制哪些实体暴露给 Splunk，可以使用 `filter` 参数。

```yaml
# Example filter to include specified domains and exclude specified entities
splunk:
  filter:
    include_domains:
      - alarm_control_panel
      - light
    include_entity_globs:
      - binary_sensor.*_occupancy
    exclude_entities:
      - light.kitchen_light
```

过滤器按以下方式应用：

1. 无过滤器
    - 包含所有实体
2. 仅包含
    - 实体列在 entities include 中：包含
    - 否则，实体匹配 domain include：包含
    - 否则，实体匹配 glob include：包含
    - 否则：排除
3. 仅排除
    - 实体列在 exclude 中：排除
    - 否则，实体匹配 domain exclude：排除
    - 否则，实体匹配 glob exclude：排除
    - 否则：包含
4. domain 和/或 glob 包含（可能也有排除）
    - 实体列在 entities include 中：包含
    - 否则，实体列在 entities exclude 中：排除
    - 否则，实体匹配 glob include：包含
    - 否则，实体匹配 glob exclude：排除
    - 否则，实体匹配 domain include：包含
    - 否则：排除
5. domain 和/或 glob 排除（无 domain 和/或 glob 包含）
    - 实体列在 entities include 中：包含
    - 否则，实体列在 exclude 中：排除
    - 否则，实体匹配 glob exclude：排除
    - 否则，实体匹配 domain exclude：排除
    - 否则：包含
6. 无 domain 和/或 glob 包含或排除
    - 实体列在 entities include 中：包含
    - 否则：排除

实体 glob 中可以使用以下字符：

`*` - 星号代表零个、一个或多个字符
`?` - 问号代表零个或一个字符

## 移除集成

要移除 Splunk 集成：

1. 从您的 `configuration.yaml` 文件中移除 `splunk:` 部分。
2. 重启 Home Assistant。

已发送到您的 Splunk 实例的数据将保留在那里，并且仍可查询。

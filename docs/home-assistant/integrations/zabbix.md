---
title: Zabbix
ha_release: 0.37
ha_domain: zabbix
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Monitoring
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@kruton'
ha_platforms:
  - sensor
description: 将 Zabbix 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Zabbix** 集成 是通过 Zabbix API 连接到 [Zabbix](https://www.zabbix.com/) 监控实例的主要 集成。

可以将 Home Assistant 的状态变化发布到 Zabbix。在 Zabbix 中需要创建一个主机（host），其中将包含作为单独监控项（item）的 Home Assistant 状态。这些监控项会通过 Zabbix 低级发现（Low-Level Discovery，LLD）自动创建。为了简化 Zabbix 中的设置，您可以为该主机使用这个[模板](/home-assistant/assets/integrations/zabbix/zbx_template_home_assistant.xml)。

目前 Home Assistant 中还支持以下设备类型：

- [传感器](#sensor)

## 配置

要设置 Zabbix 集成，请将以下信息添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
zabbix:
  host: IP_ADDRESS
```

```yaml
host:
  description: 您的 Zabbix 服务器。
  required: true
  type: string
path:
  description: Zabbix 安装路径。
  required: false
  type: string
  default: "`/zabbix/`"
ssl:
  description: 如果您的 Zabbix 安装使用 SSL，则设置为 `true`。
  required: false
  type: boolean
  default: false
username:
  description: 您的 Zabbix 用户名。
  required: false
  type: string
password:
  description: 您的 Zabbix 密码。
  required: false
  type: string
publish_states_host:
  description: 接收来自 Home Assistant 状态变化的主机。需要先在 Zabbix 中手动创建该主机，并为其关联模板（见上文）。
  required: false
  type: string
publish_string_states:
  description: 同时发布字符串状态，即无法转换为数值的状态。
  required: false
  type: boolean
  default: false
exclude:
  type: list
  description: 配置哪些集成应被排除，不发布到 Zabbix。（[配置过滤器](#configure-filter)）
  required: false
  keys:
    entities:
      type: [string, list]
      description: 要排除、不发布到 Zabbix 的实体 ID 列表。
      required: false
    entity_globs:
      type: [string, list]
      description: 排除所有匹配所列模式的实体。
      required: false
    domains:
      type: [string, list]
      description: 要排除、不发布到 Zabbix 的域列表。
      required: false
include:
  type: list
  description: 配置哪些集成应包含在发布到 Zabbix 的内容中。如果设置了此项，则所有其他实体都不会发布到 Zabbix。（[配置过滤器](#configure-filter)）
  required: false
  keys:
    entities:
      type: [string, list]
      description: 要包含并发布到 Zabbix 的实体 ID 列表。
      required: false
    entity_globs:
      type: [string, list]
      description: 包含所有匹配所列模式的实体。
      required: false
    domains:
      type: [string, list]
      description: 要包含并发布到 Zabbix 的域列表。
      required: false
```

### 完整配置

```yaml
# Example configuration.yaml entry
zabbix:
  host: ZABBIX_HOST
  path: ZABBIX_PATH
  ssl: false
  username: USERNAME
  password: PASSWORD
  publish_states_host: homeassistant
  publish_string_states: true
  exclude:
    domains:
      - device_tracker
    entities:
      - sun.sun
      - sensor.time
```

## 配置过滤器

默认情况下，不会排除任何实体。要限制哪些实体被发布到 Zabbix，您可以使用 `include` 和 `exclude` 参数。

```yaml
# Example filter to include specified domains and exclude specified entities
zabbix:
  include:
    domains:
      - alarm_control_panel
      - light
    entity_globs:
      - binary_sensor.*_occupancy
  exclude:
    entities:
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

## 传感器

`zabbix` 传感器平台让您可以监控 [Zabbix](https://www.zabbix.com/) 监控实例中当前活动触发器（trigger）的数量。

:::important
您必须已配置 <a href="#configuration">Zabbix 集成</a> 才能使用这些传感器。
:::

要进行设置，请将以下信息添加到您的 `configuration.yaml` 文件中：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: zabbix
    triggers:
      name: Important Hosts Trigger Count
      hostids: [10051,10081,10084]
      individual: true
```

```yaml
triggers:
  description: 指定此传感器用于 Zabbix 的“触发器”（triggers）。未来将会有其他 Zabbix 传感器。
  required: true
  type: string
name:
  description: 允许您为传感器指定名称，否则将使用存储在 Zabbix 中的主机名。当您指定一组 hostid 作为一个单一计数进行监控时，这很有用。
  required: false
  type: string
hostids:
  description: 这是我们想要用于过滤计数的 Zabbix hostid 列表。
  required: false
  type: string
individual:
  description: 一个 'true'/'false' 值，用于指定当提供 hostid 列表时是否显示单独的传感器。如果为 false，传感器状态将是指定主机的所有触发器的计数（如果未提供 hostids，则为 Zabbix 实例中所有主机的触发器计数）。
  required: false
  type: boolean
  default: false
```

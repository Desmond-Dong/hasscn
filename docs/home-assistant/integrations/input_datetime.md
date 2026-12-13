---
title: Input Datetime
ha_release: 0.55
ha_domain: input_datetime
ha_integration_type: helper
ha_category:
  - Store a value
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
description: 关于如何将 Input Datetime 集成接入 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Input Datetime** 集成 集成可让您创建日期和时间 辅助元素：一个存储日期、时间或两者兼有的实体（entity），其值可由您自行设置。由于该值不与物理设备绑定，您可以将其用作自动化、脚本和仪表盘中的可调日期或时间设置。例如，您可以创建一个日期和时间辅助元素来存储唤醒时间、目标日期，或自动化应运行的时刻。

在仪表盘上，日期和时间辅助元素会显示为日期选择器、时间选择器，或两者兼有。每当值发生变化时，Home Assistant 都会记录一个新的 状态，您可以在自动化和模板中使用它。您的自动化和脚本也可以更改该值，这使得日期和时间辅助元素成为在 UI 与自动化之间共享设置的便捷方式。

1. 前往 [![Open **设置** > **设备与服务** > **辅助元素** in your Home Assistant instance.](https://my.home-assistant.io/badges/helpers.svg)](https://my.home-assistant.io/redirect/helpers/)，然后选择 **创建辅助元素**。
2. 选择 **[![Open 日期和/或时间 in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=input_datetime)**。

`input_datetime` 也可以通过 YAML 进行配置。要向您的安装中添加三个日期时间输入——一个同时包含日期和时间，另外两个分别只包含日期或时间——请将以下行添加到您的 `configuration.yaml` 中：

```yaml
# Example configuration.yaml entry
input_datetime:
  both_date_and_time:
    name: Input with both date and time
    has_date: true
    has_time: true
  only_date:
    name: Input with only date
    has_date: true
    has_time: false
  only_time:
    name: Input with only time
    has_date: false
    has_time: true
```

```yaml
input_datetime:
    description: 日期时间输入的别名。允许多个条目。
    required: true
    type: map
    keys:
      name:
        description: 日期时间输入的友好名称。
        required: false
        type: string
      has_time:
        description: 如果该输入应包含时间，则设置为 `true`。`has_time` 和 `has_date` 至少必须定义一个。
        required: false
        type: boolean
        default: false
      has_date:
        description: 如果该输入应包含日期，则设置为 `true`。`has_time` 和 `has_date` 至少必须定义一个。
        required: false
        type: boolean
        default: false
      icon:
        description: 在前端中显示在输入元素前面的图标。
        required: false
        type: icon
      initial:
        description: 设置此输入的初始值，具体取决于 `has_time` 和 `has_date`。
        required: false
        type: [datetime, time, date]
        default: <today> 00:00 | 00:00 | <today>
```

## 属性

日期时间输入实体的状态会导出多个属性，这些属性在自动化和模板中非常有用。

| 属性                       | 描述                                                                                         |
| -------------------------- | -------------------------------------------------------------------------------------------- |
| `has_time`                 | 如果此实体包含时间，则为 `true`。                                                            |
| `has_date`                 | 如果此实体包含日期，则为 `true`。                                                            |
| `year`<br>`month`<br>`day` | 日期的年、月、日。<br>（仅在 `has_date: true` 时可用）                                        |
| `timestamp`                | 表示输入中所保存时间的时间戳。<br>（仅在 `has_time: true` 时可用）                            |

## 恢复状态

如果您为 `initial` 设置了有效值，此集成将以该值作为初始状态启动。否则，它将恢复 Home Assistant 停止前的状态。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 示例

以下示例展示了在自动化中将 `input_datetime` 用作触发器的用法：

```yaml
# Example configuration.yaml entry
# Turns on bedroom light at the time specified.
automation:
  triggers:
    - trigger: time
      at: input_datetime.bedroom_alarm_clock_time
  actions:
    - action: light.turn_on
      target:
        entity_id: light.bedroom
```

要动态设置 `input_datetime`，您可以调用 `input_datetime.set_datetime`。`date`、`time` 和/或 `datetime` 的值必须符合特定格式，调用才能成功。有关预期的格式，请参阅[设置输入日期时间值](/home-assistant/actions/input_datetime.set_datetime/)动作。
如果您有一个 `datetime` 对象，可以使用其 `timestamp` 方法。或者，如果您已有一个时间戳，则可以直接使用它。

```yaml
# Sets time to 05:30:00
- action: input_datetime.set_datetime
  target:
    entity_id: input_datetime.XXX
  data:
    time: "05:30:00"
# Sets time to time from datetime object
- action: input_datetime.set_datetime
  target:
    entity_id: input_datetime.XXX
  data:
    time: "{{ now().strftime('%H:%M:%S') }}"
# Sets date to 2020-08-24
- action: input_datetime.set_datetime
  target:
    entity_id: input_datetime.XXX
  data:
    date: "2020-08-24"
# Sets date to date from datetime object
- action: input_datetime.set_datetime
  target:
    entity_id: input_datetime.XXX
  data:
    date: "{{ now().strftime('%Y-%m-%d') }}"
# Sets date and time to 2020-08-25 05:30:00
- action: input_datetime.set_datetime
  target:
    entity_id: input_datetime.XXX
  data:
    datetime: "2020-08-25 05:30:00"
# Sets date and time from datetime object
- action: input_datetime.set_datetime
  target:
    entity_id: input_datetime.XXX
  data:
    datetime: "{{ now().strftime('%Y-%m-%d %H:%M:%S') }}"
# Sets date and/or time from UNIX timestamp
# This can be used whether the input_datetime has just a date,
# or just a time, or has both
- action: input_datetime.set_datetime
  target:
    entity_id: input_datetime.XXX
  data:
    timestamp: "{{ now().timestamp() }}"
```

## 故障排除

### UI 中缺少 **日期和/或时间** 辅助元素选项

#### 症状

当您前往 [![Open **设置** > **设备与服务** > **辅助元素** in your Home Assistant instance.](https://my.home-assistant.io/badges/helpers.svg)](https://my.home-assistant.io/redirect/helpers/) 添加辅助元素时，列表中没有 **日期和/或时间** 选项。

#### 描述

日期和时间辅助元素通过 [`default_config:`](/home-assistant/integrations/default_config/) 提供，它默认是您的 `configuration.yaml` 的一部分。如果您移除了 `default_config:`，该选项将不再可用。

#### 解决方法

1. 将 `input_datetime:` 添加到您的 `configuration.yaml` 中。
2. 重启 Home Assistant。
3. 重启后，从用户界面创建您的日期和时间辅助元素。

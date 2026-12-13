---
title: Calendar
ha_release: 0.33
ha_domain: calendar
ha_integration_type: entity
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
description: 关于如何在 Home Assistant 中集成日历的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Calendar

**日历（Calendar）**集成 提供日历实体，允许其他集成将日历集成到 Home Assistant 中。日历显示在日历仪表盘上，并可用于自动化。

:::note
**构建块集成**

此 calendar 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。

构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 calendar 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。

如果您的某个集成具有此构建块，本页面将记录 calendar 构建块所提供的功能。
:::

## 日历入门

Home Assistant 的日历支持主要面向自动化使用场景。它允许您基于事件触发自动化，并访问日历集成提供的事件信息，而无论实际的日历数据存储在哪里。当某个集成支持时，Home Assistant 还可以在外部日历中创建、编辑和删除事件，从而实现对日历的读写交互。

Home Assistant 并非旨在取代功能齐全的个人日历。相反，它与外部日历平台协同工作，并以强大的自动化能力对其进行补充。

根据您的需求，您可以从以下几种方式中选择：

- 使用现有的外部日历：探索内置的[日历集成](/home-assistant/integrations/#calendar)，将 Home Assistant 连接到您偏好的日历平台，并将其事件用于自动化。

- 运行您自己的功能齐全、注重隐私的日历平台：像 [Nextcloud Calendar](https://apps.nextcloud.com/apps/calendar) 或其他[自托管日历平台](https://github.com/awesome-selfhosted/awesome-selfhosted)这样的解决方案提供完整的日历功能，并通过 CalDAV 公开日历。您可以使用 [CalDAV 集成](/home-assistant/integrations/caldav/)将它们与 Home Assistant 集成，同时在 Home Assistant 之外保留完整的日历管理。

- 使用简单的本地事件存储进行自动化：[本地日历集成（Local Calendar）](/home-assistant/integrations/local_calendar/)提供了一个完全本地的日历，专为自动化工作流程设计。它并不旨在作为通用的个人日历使用。

## 查看和管理日历

每个日历在 Home Assistant 中都表示为它自己的实体，可以在日历仪表盘上查看和管理。您可以在 Home Assistant 实例的主侧边栏中找到日历仪表盘。

一些日历集成允许 Home Assistant 直接从 Home Assistant 管理您的日历。在这种情况下，您可以通过选择日历仪表盘右下角的 **添加事件（Add event）** 按钮来添加新事件。

日历仪表盘可以让您快速查看即将发生的事件并进行简单的事件编辑，从而更轻松地构建和排查依赖日历数据的自动化。

另请参阅下方的[动作（Actions）](#actions)。

## 日历卡片

要在仪表盘上直接显示日历事件，Home Assistant 提供了[日历卡片（calendar card）](/home-assistant/dashboards/calendar/)。该卡片显示来自一个或多个日历实体的即将发生的事件，并提供对您日程安排的快速一览视图。

## 日历状态

状态显示是否存在活动事件。每一项都显示您在 Home Assistant 界面中看到的标签，其后是 Home Assistant 存储的状态。如果您编写模板或在 YAML 中编辑自动化，请使用存储的状态。

- **开启（On）**（`on`）：日历有一个活动事件。
- **关闭（Off）**（`off`）：日历没有活动事件。

此外，实体还可能具有以下状态：

- **不可用（Unavailable）**（`unavailable`）：实体当前不可用。

## 自动化

日历[触发器（Triggers）](/home-assistant/docs/automation/trigger)可基于事件的开始或结束启用自动化。有关完整详情，请查看[教程：创建您的第一个自动化](/home-assistant/getting-started/automation/)或[自动化（Automation）](/home-assistant/docs/automation/)文档。

日历触发器是基于日历事件进行自动化的最佳方式。日历实体也可以用于基于其状态进行自动化，但这些方式功能有限，且属性仅表示下一个事件。

[![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)

![截图 触发器](/home-assistant/images/integrations/calendar/trigger.png)

YAML 中日历触发器的示例：

```yaml
automation:
  - triggers:
    - trigger: calendar
      # Possible values: start, end
      event: start
      # The calendar entity_id
      entity_id: calendar.personal
      # Optional time offset to fire a set time before or after event start/end
      offset: -00:15:00
```

日历触发器通常不应使用自动化模式 `single`，以确保在多个事件同时开始时触发器能够触发。例如，请改用 `queued` 或 `parallel`。请注意，日历每 15 分钟读取一次。测试时，请确保您规划的事件距离当前时间不少于 15 分钟，否则您的触发器可能不会触发。

有关可用于条件或动作的其他触发器数据，请参阅[自动化触发器变量：日历](/home-assistant/docs/automation/trigger-data/#calendar-triggers)。

### 自动化方案

以下是使用日历触发器的几个示例方式。

<details>
<summary>Example: Calendar Event Notification </summary>

此示例自动化包括：

- 针对日历实体 `calendar.personal`。
- 在任何日历事件开始时。
- 发送包含事件标题和开始时间的通知。
- 允许多个事件同时开始。

```yaml
automation:
  - alias: "Calendar notification"
    triggers:
      - trigger: calendar
        event: start
        entity_id: calendar.personal
    actions:
      - action: persistent_notification.create
        data:
          message: >-
            Event {{ trigger.calendar_event.summary }} @
            {{ trigger.calendar_event.start }}
```

</details>

<details>
<summary>Example: Calendar Event Light Schedule </summary>

此示例包括：

- 针对日历实体 ` calendar.device_automation`。
- 当事件摘要包含 `Front Lights` 时。
- 在事件开始和结束时打开和关闭名为 `light.front` 的灯。

```yaml
automation:
  - alias: "Front Light Schedule"
    triggers:
      - trigger: calendar
        event: start
        entity_id: calendar.device_automation
      - trigger: calendar
        event: end
        entity_id: calendar.device_automation
    conditions:
      - condition: template
        value_template: "{{ 'Front Lights' in trigger.calendar_event.summary }}"
    actions:
      - if:
          - "{{ trigger.event == 'start' }}"
        then:
          - action: light.turn_on
            target:
              entity_id: light.front
        else:
          - action: light.turn_off
            target:
              entity_id: light.front
```

</details>

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/)以查看来自其他集成的触发器。

## 条件列表

此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅[条件参考](/home-assistant/conditions/)。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

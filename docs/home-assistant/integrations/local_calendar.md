---
title: Local calendar
ha_release: 2022.12
ha_domain: local_calendar
ha_category:
  - Calendars & to-dos
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@allenporter'
ha_platforms:
  - calendar
  - diagnostics
description: 关于如何在 Home Assistant 中使用本地日历的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Local calendar

**本地日历（Local calendar）**集成 允许您在 Home Assistant 中创建事件日历，用于驱动自动化。

日历 实体（entity）具有表示下一个即将发生事件（仅一个）的状态和属性。日历触发器（trigger）是一种更灵活的驱动自动化的方式，比使用实体状态的限制更少。

## 配置

要将 Local calendar integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=local_calendar)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=local_calendar) 按钮。

- 搜索 **Local calendar** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 已取消的事件

如果您在设置日历时选择了**上传 iCalendar 文件（.ics）**，该文件可能包含已取消的事件。Home Assistant 会将它们排除在外：它们不会出现在日历中，不会改变日历实体的状态，也不会触发[日历自动化](/home-assistant/integrations/calendar/#automation)。

## 日历事件自动化

单个日历*事件*可以驱动如下自动化：

- 在名为 *Front Yard Light* 的事件*开始*时打开灯
- 在*任何事件开始前 5 分钟*发送通知
- 在名为 *Exercise* 的事件*结束后 30 分钟*停止媒体播放器。

请参阅[日历自动化](/home-assistant/integrations/calendar#automation)了解概览，并阅读更多关于[日历触发器变量](/home-assistant/docs/automation/trigger-data/#calendar-triggers)的内容，了解您可以在条件（condition）或动作（action）中使用的可用信息，例如事件的 `summary`、`description`、`location` 等。

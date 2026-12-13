---
title: Date
ha_release: 2023.6
ha_domain: date
ha_integration_type: entity
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
description: 关于如何在 Home Assistant 中设置日期（date）实体的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Date

**Date**（日期）集成 用于控制和监控设备上的日期。

:::note
**构建块集成**

此 date 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。

构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 date 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。

如果您的某个集成具有此构建块，本页面将记录 date 构建块所提供的功能。
:::

如果您正在寻找创建类似实体的方法，请查看[日期/时间辅助元素](/home-assistant/integrations/input_datetime)。

## 日期状态

日期实体的状态是日期，以 YYYY-MM-DD 格式存储，例如 `2020-01-01`。Home Assistant 界面会以您本地的日期格式显示该日期。

此外，该实体还可以具有以下状态。每一项都显示界面标签，其后是存储的状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不可知。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

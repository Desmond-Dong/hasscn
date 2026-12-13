---
title: Select
ha_release: 2021.7
ha_domain: select
ha_integration_type: entity
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
description: 有关如何使用 Home Assistant 管理选择（Select）实体的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Select

**Select** 集成 管理选择实体的状态，并允许您对其进行控制。此集成允许其他集成为实体提供一组有限的可选选项。

:::note
**构建块集成**

此 select 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。

构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 select 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。

如果您的某个集成具有此构建块，本页面将记录 select 构建块所提供的功能。
:::

## 选择状态

选择实体的 状态 是当前选中的选项。Home Assistant 界面显示该选项的标签。如果集成对其选项进行了翻译，标签可能与存储的选项不同。如果您编写模板或在 YAML 中编辑自动化，请使用存储的选项。

此外，实体还可以具有以下状态。每一项都显示界面标签，后跟存储的状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/)以查看来自其他集成的触发器。

## 条件列表

此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅[条件参考](/home-assistant/conditions/)。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

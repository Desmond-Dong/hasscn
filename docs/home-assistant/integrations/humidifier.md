---
title: Humidifier
ha_release: 0.112
ha_domain: humidifier
related:
  - docs: /docs/configuration/customizing-entities/
  - title: 自定义设备
  - docs: /dashboards/
  - title: 仪表盘
ha_integration_type: entity
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
  - '@Shulyaka'
description: 在 Home Assistant 中设置湿度控制设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Humidifier

**加湿器（Humidifier）**集成用于控制和监测加湿器、除湿器和恒湿器（hygrostat）设备。

:::note
**构建块集成**

此 humidifier 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。

构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 humidifier 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。

如果您的某个集成具有此构建块，本页面将记录 humidifier 构建块所提供的功能。
:::

## 加湿器状态

加湿器实体可以具有以下状态。每一项都显示了您在 Home Assistant 界面中看到的标签，其后是 Home Assistant 存储的状态。如果您编写模板或在 YAML 中编辑自动化，请使用存储的状态。

- **开启**（`on`）：加湿器已打开。
- **关闭**（`off`）：加湿器已关闭。

此外，实体还可以具有以下状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

## 设备类别

设备类别（device class）告诉 Home Assistant 设备是向空气中增加湿度还是移除湿度。Google Home 和 Apple Home 使用设备类别将设备显示为加湿器或除湿器。

提供加湿器的集成会设置设备类别。

### 自动化和模板中的设备类别

- 自动化：设备类别不会改变加湿器在自动化中的工作方式。
- 模板：设备类别是实体的 `device_class` 属性。请使用存储的值，例如 `dehumidifier`。例如，您可以[按设备类别查找实体](/home-assistant/docs/templating/patterns/#finding-entities-by-device-class)。

### 可用设备类别列表

如果没有设备类别，Home Assistant 会将该设备视为加湿器。

每一项都显示了您在 Home Assistant 界面中看到的名称，其后是 Home Assistant 存储的设备类别。

- **加湿器**（`humidifier`）：向周围空气中增加湿度。
- **除湿器**（`dehumidifier`）：从周围空气中移除湿度。

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/)以查看来自其他集成的触发器。

## 条件列表

此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅[条件参考](/home-assistant/conditions/)。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

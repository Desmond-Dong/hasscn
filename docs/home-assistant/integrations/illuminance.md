---
title: Illuminance
ha_release: 2026.4
ha_domain: illuminance
ha_integration_type: system
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
description: 此集成提供照度自动化触发器和条件。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Illuminance

此 集成 为设备类别为光线（light）的二进制传感器，以及设备类别为照度（illuminance）的传感器和数字实体提供自动化触发器和条件。此集成没有配置选项。

## 照度与亮度

- **照度（Illuminance）** 是测量输入值。它描述有多少环境光到达传感器，并由房间或室外光线传感器等实体以勒克斯（lx）为单位报告。你可以使用此集成中的触发器和条件对其做出响应。
- **亮度（Brightness）** 是可控制的输出值。它是 [Light 集成](/home-assistant/integrations/light/)中灯光实体的属性，以 0 到 255 之间的值表示，或在界面中以百分比表示。你可以在打开灯具时设置它，例如使用 **打开灯光** 动作并将 **亮度** 设置为 40%。

一种常见的组合方式是：使用 [照度跨过阈值](/home-assistant/triggers/illuminance.crossed_threshold/) 触发器在环境光下降时做出响应，然后使用 Light 集成的 **打开灯光** 动作将灯具设置为你想要的亮度级别。

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/)以查看来自其他集成的触发器。

## 条件列表

此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅[条件参考](/home-assistant/conditions/)。

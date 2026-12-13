---
title: Switch
ha_release: 0.7
ha_domain: switch
related:
  - docs: /docs/configuration/customizing-entities/
  - title: 自定义设备
  - docs: /dashboards/
  - title: 仪表盘
ha_integration_type: entity
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
ha_platforms:
  - light
description: 关于如何在 Home Assistant 中设置开关的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Switch

**开关**（Switch）集成 管理开关实体（entity）的状态，并允许您控制它们。

- 为您的每个开关维护一个状态。
- 注册 `switch.turn_on`、`switch.turn_off` 和 `switch.toggle` 动作来控制开关。

:::note
**构建块集成**

此 switch 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。

构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 switch 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。

如果您的某个集成具有此构建块，本页面将记录 switch 构建块所提供的功能。
:::

## 开关状态

开关实体可以具有以下状态。每一项都显示了您在 Home Assistant 界面中看到的标签，以及 Home Assistant 存储该状态时的形式。如果您编写模板或在 YAML 中编辑自动化，请使用存储的状态。

- **开启**（`on`）：开关已打开。
- **关闭**（`off`）：开关已关闭。

此外，实体还可以具有以下状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

## 设备类型

设备类型（device class）告诉 Home Assistant 一个开关是否控制电源插座。Home Assistant 使用设备类型来选择图标。Google Home、Alexa 和 Apple Home 使用设备类型将插座显示为插座或智能插头。

提供该开关的集成会设置设备类型。

### 自动化和模板中的设备类型

- 自动化：设备类型不会改变开关在自动化中的工作方式。
- 模板：设备类型是实体的 `device_class` 属性。请使用存储的值，例如 `outlet`。例如，您可以[按设备类型查找实体](/home-assistant/docs/templating/patterns/#finding-entities-by-device-class)。

### 可用设备类型列表

没有设备类型的开关是通用开关，默认显示 [mdi:toggle-switch-variant]。

每一项都显示了您在 Home Assistant 界面中看到的名称，以及 Home Assistant 存储该设备类型时的形式。

- [mdi:power-plug] **插座**（`outlet`）：用于电源插座的开关。
- [mdi:toggle-switch-variant] **开关**（`switch`）：通用开关。

### 更改开关的设备类型

如果一个开关控制的是插座或智能插头，但显示为开关，或者相反，您可以更改其设备类型。

只有当开关具有唯一 ID 时，您才能在 UI 中更改设备类型。没有唯一 ID 的开关会在其实体设置中显示一条消息。对于此类开关，您可以通过[自定义](/home-assistant/docs/configuration/customizing-entities/#customizing-an-entity-in-yaml)在 YAML 中更改设备类型。

1. 前往 [![Open **设置** > **设备与服务** > **实体** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 并选择该开关。
2. 在右上角，选择 **设置** [mdi:cog-outline]。
3. 在 **显示为** 下，选择 **开关** 或 **插座**。
   - 其他选项（例如 **灯** 或 **风扇**）不会更改设备类型。相反，Home Assistant 会创建一个该类型的新实体并隐藏该开关。详情请参阅[更改开关的设备类型](/home-assistant/integrations/switch_as_x/)。
4. 选择 **更新**。
   - 结果：开关将显示匹配的图标，除非您已为该开关设置了自定义图标。

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/)以查看来自其他集成的触发器。

## 条件列表

此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅[条件参考](/home-assistant/conditions/)。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

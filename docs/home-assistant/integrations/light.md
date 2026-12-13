---
title: Light
ha_release: pre 0.7
ha_domain: light
ha_integration_type: entity
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
description: 关于如何在 Home Assistant 中设置灯的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Light

**Light** 集成允许您跟踪和控制各种灯泡。请阅读您的特定灯硬件对应的集成文档，了解如何启用它。

:::note
**构建块集成**

此 light 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。

构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 light 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。

如果您的某个集成具有此构建块，本页面将记录 light 构建块所提供的功能。
:::

## 灯实体的状态和属性

灯 实体可以具有以下 状态：`on` 或 `off`。可用属性列表取决于 设备。请参阅您的灯对应的集成文档。

<p class='img'>
  <img src='/home-assistant/images/integrations/light/state_light.png' alt='Screenshot of the States tab showing a light with the state on and its attributes, such as brightness and color'>
  一个状态为 <code>on</code> 的灯及其属性。
</p>

## 默认开启值

要设置灯开启时的默认颜色、亮度和过渡值，请创建一个自定义的 `light_profiles.csv`，通常位于您找到 `configuration.yaml` 的默认配置文件夹中。

`light_profiles.csv` 必须包含表头。表头的格式为：

```txt
id,x,y,brightness,transition
```

- `id`：配置文件的名称，用于在动作调用中引用它。
- `x`：CIE 1931 色彩空间（xy 颜色）的 X 坐标。它是一个通常介于 0 和 1 之间的浮点数。
- `y`：CIE 1931 色彩空间的 Y 坐标。它是一个通常介于 0 和 1 之间的浮点数。
- `brightness`：要应用的亮度级别。它是一个介于 0 和 255 之间的字节值，而不是百分比。
- `transition`：一个可选的正整数，指定灯过渡到新状态的过渡时间（以秒为单位）。此列可以从文件中省略。

应为每个灯的实体标识符添加 `.default` 后缀以定义默认值。例如，对于 `light.ceiling_2`，`profile` 字段为 `light.ceiling_2.default`。要为所有灯定义默认值，可以使用标识符 `group.all_lights.default`。单个设置始终优先于 `all_lights` 的默认设置。

:::note
如果灯实体处于 `on` 状态，则只有在动作数据属性 `profile` 中调用默认配置文件时，才会应用其亮度，就像其他任何命名配置文件一样。除非在动作数据中另有指定，否则过渡属性将应用于所有 `light.turn_on`、`light.toggle` 和 `light.turn_off` 动作。
:::

### `light_profiles.csv` 文件示例

```txt
id,x,y,brightness,transition
relax,0.5119,0.4147,144,2
concentrate,0.2921,0.2606,240,1
reading,0.4448,0.4066,200
light.living_room_lamp.default,0.4576,0.4101,180
light.bedroom_lamp.default,0.5014,0.4152,60,3
group.all_lights.default,0.4448,0.4066,254,2
```

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/)以查看来自其他集成的触发器。

## 条件列表

此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅[条件参考](/home-assistant/conditions/)。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

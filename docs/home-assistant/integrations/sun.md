---
title: Sun
ha_release: pre 0.7
ha_domain: sun
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_integration_type: service
ha_category:
  - Forecasts
ha_iot_class: calculated
ha_quality_scale: internal
ha_config_flow: true
ha_codeowners:
  - '@home-assistant/core'
ha_platforms:
  - binary_sensor
  - sensor
description: 在 Home Assistant 中跟踪太阳的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**太阳（Sun）**集成 会根据您配置的家庭位置计算与太阳相关的时间，例如日出、日落、黎明和黄昏。这意味着所有基于时间的计算和触发器都将针对您在[基本配置](/home-assistant/docs/configuration/basic/)中定义的特定位置而准确无误。

太阳集成将使用[![Open 在 Home Assistant 配置中设置的位置 in your Home Assistant instance.](https://my.home-assistant.io/badges/general.svg)](https://my.home-assistant.io/redirect/general/)来跟踪太阳是在地平线之上还是之下。太阳可以在自动化中用作[带有可选偏移量的触发器来模拟黎明/黄昏][sun_trigger]，或用作[带有可选偏移量的条件来测试太阳是否已经落下或升起][sun_condition]。

[sun_trigger]: /docs/automation/trigger/#sun-trigger
[sun_condition]: /conditions/sun/

## 默认已配置

此集成默认已配置并安装，因此您无需自行设置，除非您已从 YAML 配置中禁用或删除了 [`default_config:`](/home-assistant/integrations/default_config/) 行。

如果是这种情况，请按照以下步骤进行设置。

## 配置

要将 Sun service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sun)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sun) 按钮。

- 搜索 **Sun** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## YAML 配置

或者，您可以通过 YAML 手动配置和设置此集成。要在您的安装中启用太阳集成，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。

```yaml
# Example configuration.yaml entry
sun:
```

<p class='img'>
<img src='/home-assistant/images/screenshots/more-info-dialog-sun.png' />
</p>

## 自动化触发器

Home Assistant 提供了一组专用的太阳触发器，用于日出、日落、黎明、黄昏、太阳正午、太阳子夜、黄金时刻、蓝色时刻、极昼、极夜以及太阳的高度角。完整列表请参见下方的[触发器列表](#list-of-triggers)。

例如，要在日出时运行自动化，请使用 [Sunrise](/home-assistant/triggers/sun.sunrise/) 触发器。在自动化编辑器中，添加一个触发器并搜索 **Sunrise**。要在日出之前或之后运行，请在 **Offset** 下选择 **Before** 或 **After**，然后设置 **Duration**。

在 YAML 中，Sunrise 触发器如下所示：

```yaml
triggers:
  - trigger: sun.sunrise
```

### 经典太阳触发器

经典的 `sun` 触发器仍然受支持。它会在太阳升起或落下时做出反应，并带有可选的偏移量。专用触发器提供了更多太阳事件，例如黎明、黄昏和黄金时刻，并允许您在 UI 中将偏移量设置为 **Before** 或 **After**。

经典太阳触发器需要触发器类型 `sun` 和一个事件（`sunset` 或 `sunrise`）：

```yaml
triggers:
  - trigger: sun
    event: sunrise
```

以下键可用：

- **`event`**：必填。`sunrise` 或 `sunset`。
- **`offset`**：可选。相对于太阳事件的时间偏移量，以秒数或 `HH:MM:SS` 格式指定。负值使触发器在太阳事件_之前_做出反应，正值使其在_之后_做出反应。

例如，如果日出时间是 06:00，而您设置了 `offset: "-01:00:00"`，则自动化将在 05:00 运行。使用 `offset: "01:00:00"` 时，它将在 07:00 运行。同样的规则也适用于日落。

:::tip
由于晨昏蒙影的持续时间全年都在变化，固定的偏移量并不总是在黎明或黄昏前后触发自动化的最佳方式。要获得更精确的黎明或黄昏自动化，请使用 [Dawn](/home-assistant/triggers/sun.dawn/) 或 [Dusk](/home-assistant/triggers/sun.dusk/) 触发器，您可以在其中选择 **Twilight type**。要在太阳达到特定角度时做出反应，请使用 [Sun elevation crossed threshold](/home-assistant/triggers/sun.elevation_crossed_threshold/) 触发器。
:::

### 太阳高度角触发器

太阳高度角是太阳与地平线之间的角度。要在太阳达到特定角度时运行自动化，请使用 [Sun elevation crossed threshold](/home-assistant/triggers/sun.elevation_crossed_threshold/) 触发器。要对每次高度角更新做出反应，请改用 [Sun elevation changed](/home-assistant/triggers/sun.elevation_changed/) 触发器。

这对于黎明或黄昏前后的自动化非常有用，因为晨昏蒙影的长度在一年中会发生变化。`0` 度到 `-6` 度之间的值常用于晨昏蒙影。例如，`-4` 度可以作为打开室外照明的实用参考点。

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: sun.elevation_crossed_threshold
  options:
    threshold:
      type: below
      value:
        number: -4
```

</details>

### 维护实体 `sun.sun`

| 可能的状态      | 描述                       |
| --------------- | ---------------------------------- |
| `above_horizon` | 当太阳位于地平线之上时。 |
| `below_horizon` | 当太阳位于地平线之下时。 |

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/)以查看来自其他集成的触发器。

## 条件列表

此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅[条件参考](/home-assistant/conditions/)。

## 传感器

为了向后兼容，这些传感器也可以作为 `sun.sun` 实体的属性使用。

| 传感器        | 描述                                                                                                            |
| ------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Next rising   | 下一次太阳升起的日期和时间（UTC）。                                                                         |
| Next setting  | 下一次太阳落下的日期和时间（UTC）。                                                                        |
| Next dawn     | 下一次黎明的日期和时间（UTC）。                                                                               |
| Next dusk     | 下一次黄昏的日期和时间（UTC）。                                                                               |
| Next noon     | 下一次太阳正午的日期和时间（UTC）。                                                                         |
| Next midnight | 下一次太阳子夜的日期和时间（UTC）。                                                                     |
| Elevation     | 太阳高度角。这是太阳与地平线之间的角度。负值表示太阳位于地平线之下。 |
| Azimuth       | 太阳方位角。该角度从正北方向顺时针显示。                                                                |

## 二进制传感器

为了向后兼容，这些二进制传感器也可以作为 `sun.sun` 实体的属性使用。

| 传感器        | 描述                                                                                                            |
| ------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Solar rising  | 当太阳正在升起时（在太阳子夜之后、太阳正午之前）为 `on`。                                    |

---
title: Compensation
ha_release: 2021.5
ha_domain: compensation
ha_platforms:
  - sensor
ha_integration_type: helper
ha_quality_scale: legacy
ha_category:
  - Calculate a value
ha_iot_class: calculated
ha_config_flow: true
ha_codeowners:
  - '@Petro31'
description: 关于如何将补偿传感器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**补偿**（Compensation）集成会读取其他传感器的状态。它将补偿后的值作为状态导出到一个单独的实体中，并将以下值作为属性导出：`entity_id` 和 `coefficients`。会对提供的所有数据点拟合一个多项式，默认为线性。

## 配置

要将 Compensation helper 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=compensation)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在屏幕顶部，选择标签页：[![Open **Helpers** in your Home Assistant instance.](https://my.home-assistant.io/badges/helpers.svg)](https://my.home-assistant.io/redirect/helpers/)。
- 在右下角，选择
  [![Open Create helper in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=compensation) 按钮。

- 搜索 **Compensation** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

有关这些配置选项的更多信息，请参阅 [YAML 配置](#yaml-configuration) 部分。

- **`Name`**：传感器应使用的名称。
- **`Entity`**：提供输入的实体。
- **`Data points`**：数据点转换的集合。为每一组设置未补偿的值和已补偿的值。
- **`Attribute`**：要监视/补偿的源属性。省略时，将使用源的状态值。
- **`Degree`**：多项式的阶数。例如，线性补偿（y = x + 3）的阶数为 1，二次补偿（y = x<sup>2</sup> + x + 3）的阶数为 2，依此类推。
- **`Precision`**：定义计算所得传感器值的小数位数。
- **`Unit of measurement`**：定义传感器的测量单位（如果有）。
- **`Lower limit`**：为传感器启用下限。下限由数据集合中的数据点定义，即最低的未补偿值。
- **`Upper limit`**：为传感器启用上限。上限由数据集合中的数据点定义，即最高的未补偿值。

## YAML 配置

要启用补偿传感器，请将以下行添加到你的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
compensation:
  media_player_db_volume:
    source: media_player.yamaha_receiver
    attribute: volume_level
    unit_of_measurement: dB
    data_points:
      - [0.2, -80.0]
      - [1.0, 0.0]

  media_player_zone_2_db_volume:
    source: media_player.yamaha_receiver_zone_2
    attribute: volume_level
    unit_of_measurement: dB
    # Ensure that the sensor's value will not have a state lower than -80.0
    # when the source sensors value is less than 0.2
    lower_limit: true
    # Ensure that the sensor's value will not have a state greater than 0.0
    # when the source sensors value is greater than 1.0
    upper_limit: true
    data_points:
      - [0.2, -80.0]
      - [1.0, 0.0]
```

```yaml
attribute:
  description: 要监视/补偿的源属性。省略时，将使用源的状态值。
  required: false
  type: string
data_points:
  description: "数据点转换的集合，格式为 `[uncompensated_value, compensated_value]`，例如 `[1.0, 2.1]`。所需的数据点数量等于多项式的 `degree` + 1。例如，线性补偿（`degree: 1`）至少需要 2 个数据点。"
  required: true
  type: list
degree:
  description: "多项式的阶数。例如，线性补偿（y = x + 3）的阶数为 1，二次补偿（y = x<sup>2</sup> + x + 3）的阶数为 2。"
  required: false
  default: 1
  type: integer
device_class:
  description: 设置[设备的类别](/home-assistant/integrations/sensor#device-class)，更改前端显示的设备状态和图标。
  required: false
  type: string
lower_limit:
  description: "为传感器启用下限。下限由数据集合（`data_points`）中最小的 `uncompensated_value` 定义。例如，如果最小的 `uncompensated_value` 值为 `1.0`，与之配对的 `compensated_value` 为 `0.0`，那么任何小于 `1.0` 的 `source` 状态都会产生 `0.0` 的补偿状态。"
  required: false
  type: boolean
  default: false
name:
  description: 在前端中使用的名称。
  required: false
  type: string
precision:
  description: 通过 round() 的参数定义计算值的精度。
  required: false
  default: 2
  type: integer
source:
  description: 要监视/补偿的实体。
  required: true
  type: string
state_class:
  description: 传感器的 [state_class](/home-assistant/integrations/sensor/#state-class)。
  required: false
  type: string
unique_id:
  description: 唯一标识此传感器的 ID。将其设置为唯一值即可允许通过 UI 进行自定义。
  required: false
  type: string
unit_of_measurement:
  description: 定义传感器的测量单位（如果有）。当设置了 `device_class` 时，单位必须是[该设备类别所列的单位](/home-assistant/integrations/sensor/#list-of-available-device-classes)之一。
  required: false
  type: string
upper_limit:
  description: "为传感器启用上限。上限由数据集合（`data_points`）中最大的 `uncompensated_value` 定义。例如，如果最大的 `uncompensated_value` 值为 `5.0`，与之配对的 `compensated_value` 为 `10.0`，那么任何大于 `5.0` 的 `source` 状态都会产生 `10.0` 的补偿状态。"
  required: false
  type: boolean
  default: false
```

---
title: 获取雷达预报
action: irm_kmi.get_forecasts_radar
domain: irm_kmi
response: required
description: 获取 IRM KMI 天气实体的可用降雨雷达预报。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - weather.get_forecasts
search: false
---

# 获取雷达预报

使用此动作获取您的某个 IRM KMI 天气实体的降雨雷达预报。每个条目对应一帧雷达图像，包含预期的降雨强度，因此您可以了解是否即将下雨以及雨势有多大。

[`weather.get_forecasts`](/home-assistant/actions/weather.get_forecasts/) 提供的常规预报涵盖数小时和数天。此动作仅涵盖降水，每个雷达帧对应一个条目。适用于短期决策，例如在阵雨来临前暂停浇灌花园。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取雷达预报：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要获取预报的 IRM KMI 天气实体。
6. 在该目标显示的动作中，选择 **Royal Meteorological Institute of Belgium: Get radar forecasts**。
7. 在 **响应变量** 字段中，输入一个用于存储数据的名称，例如 `radar`。
8. 选择 **保存**。

### UI 中的选项

- **`Include past forecasts`**（可选）：是否同时返回当前帧之前的雷达帧。当前帧始终会返回。默认禁用。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `irm_kmi.get_forecasts_radar`。由于它会返回数据，请将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: irm_kmi.get_forecasts_radar
  target:
    entity_id: weather.brussels
  response_variable: radar
```

</details>

这会将 `weather.brussels` 的雷达预报存储在 `radar` 中。

### YAML 中的选项

- **`include_past_forecasts`**（`boolean`，可选，默认 `false`）：是否同时返回当前帧之前的雷达帧。当前帧始终会返回。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 IRM KMI weather entity 运行动作。

- **实体**：一个特定的 IRM KMI weather entity，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 IRM KMI weather entity。
- **区域**：某个房间或区域中的所有 IRM KMI weather entity。
- **楼层**：某个楼层上的所有 IRM KMI weather entity。
- **标签**：共享某个标签的所有 IRM KMI weather entity。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 IRM KMI weather entity。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应以每个目标天气实体的实体 ID 为键。对于每个实体，响应包含一个 `forecast` 列表，每个雷达帧对应一个条目，按从旧到新排序。每个条目包含以下字段：

- `datetime`：雷达帧的开始时间。
- `precipitation`：预期的降雨强度，单位为 mm/h。当提供方未报告该帧的强度时为 `null`。
- `rain_forecast_min` 和 `rain_forecast_max`：预期降雨强度的下限和上限，单位为 mm/h。
- `might_rain`：该帧期间是否可能下雨。
- `unit`：降雨强度的单位，`mm/h`。

一个简化的响应示例如下：

```yaml
weather.brussels:
  forecast:
    - datetime: "2023-12-28T15:10:00+01:00"
      precipitation: 0.6
      rain_forecast_min: 0.3
      rain_forecast_max: 0.9
      might_rain: true
      unit: mm/h
    - datetime: "2023-12-28T15:20:00+01:00"
      precipitation: 0.3
      rain_forecast_min: 0.0
      rain_forecast_max: 0.6
      might_rain: true
      unit: mm/h
```

## 注意事项

- 不包含过去的预报时，第一个条目是覆盖当前时间的雷达帧。其 `datetime` 是该帧的开始时间，因此可能是几分钟之前。
- 在比利时和卢森堡，帧间隔为 10 分钟；在荷兰为 5 分钟。不要指望帧的数量是固定的。
- 此动作使用集成上次更新时的雷达数据，不会向提供方发送新的请求。
- 如果提供方没有该位置的雷达数据，动作将失败并报错 "The rain radar reported no forecast for this location"。请在下次更新后重试。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：雨要来了时跳过洒水器

在傍晚浇灌运行之前，检查雷达，只有在所有帧中都没有显示降雨时才打开洒水器。

- **触发器**：时间，20:00:00
- **动作**：获取雷达预报
  - **目标**：Brussels（`weather.brussels`）
  - **响应变量**：`radar`
- **条件**：模板，没有任何帧有雨
- **动作**：打开开关
  - **目标**：洒水器（`switch.sprinklers`）

<details>
<summary>雨要来了时跳过洒水器的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Water the garden unless rain is coming"
  triggers:
    - trigger: time
      at: "20:00:00"
  actions:
    - action: irm_kmi.get_forecasts_radar
      target:
        entity_id: weather.brussels
      response_variable: radar
    - condition: template
      value_template: >
        {{ radar['weather.brussels'].forecast
           | map(attribute='precipitation')
           | reject('none')
           | select('gt', 0)
           | list
           | count == 0 }}
    - action: switch.turn_on
      target:
        entity_id: switch.sprinklers
```

</details>

</details>

### 自动化：下雨前提前提醒

每 10 分钟检查一次雷达，当当前无雨但后续帧中显示有雨时发送通知。随着雨的临近，您可能会收到多次相同的提醒。

- **触发器**：时间模式，每 10 分钟
- **动作**：获取雷达预报
  - **目标**：Brussels（`weather.brussels`）
  - **响应变量**：`radar`
- **条件**：模板，当前帧无雨且后续帧有雨
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>下雨前提前提醒的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Warn me before rain starts"
  triggers:
    - trigger: time_pattern
      minutes: /10
  actions:
    - action: irm_kmi.get_forecasts_radar
      target:
        entity_id: weather.brussels
      response_variable: radar
    - variables:
        rates: >
          {{ radar['weather.brussels'].forecast
             | map(attribute='precipitation')
             | list }}
    - condition: template
      value_template: >
        {{ rates[0] == 0
           and rates | reject('none') | select('gt', 0) | list | count > 0 }}
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Rain is on its way."
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [获取天气预报](/home-assistant/actions/weather.get_forecasts/)：从一个或多个天气实体中检索预报。

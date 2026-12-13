---
title: 二氧化硫数值
condition: air_quality.is_so2_value
domain: air_quality
description: 测试一个或多个实体的二氧化硫水平。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - air_quality.is_no2_value
  - air_quality.is_ozone_value
search: false
---

# 二氧化硫数值

当二氧化硫（SO2）传感器的读数达到特定水平时，**二氧化硫数值**条件即通过。SO2 是一种有刺激性气味的气体，由燃烧化石燃料和火山活动释放。水平升高会刺激呼吸系统，使室外空气令人不适。此条件让你的自动化能够响应真实读数：当 SO2 过高时关闭窗户并通知你留在室内，并在读数下降后让新鲜空气重新进入。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用 Sulphur dioxide value：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择您的 sulphur dioxide sensor 所在的区域（例如您的 garden or balcony）。您也可以选择设备、特定实体或标签。
5. 在为该目标显示的条件中，选择 Sulphur dioxide value。
6. 在 **阈值类型** 下，设置条件所比较的级别：
   1. 选择读数必须 **高于**、**低于**、**在范围内** 还是 **在范围外** 阈值。
   2. 选择 **数字** 或 **实体**：
      - **数字**：输入 a fixed level directly, for example `40`。对于 **在范围内** 或 **在范围外**，需同时输入下限和上限。
      - **实体**：使用传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值：
        - 数字辅助元素：您无需编辑自动化即可调整阈值。传感器读数会与数字辅助元素的当前值进行比较。
        - 传感器：其当前读数即为阈值，并随传感器变化自动更新。
        - 对于 **在范围内** 或 **在范围外**，您需要两个实体：一个用于下限，一个用于上限（例如两个独立的数字辅助元素）。
        - 如果您没有数字辅助元素，可以通过选择 **创建新的数字辅助元素** 来创建一个。

7. 在 **单位** 下，选择用于阈值比较的 concentration unit(ppb or μg/m³)。

8. 在 **条件满足条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
9. 选择 **保存**。

### 界面中的选项

- **`阈值类型`**：实体读数与之比较的阈值。**高于**和**低于**是互斥的：读数等于阈值时不通过。**在范围内**包含两个边界：读数等于任一边界即通过。**在范围外**排除两个边界：读数等于任一边界时不通过。选择**数字**以输入 a fixed level，或选择**实体**以使用传感器或数字辅助元素作为动态阈值。
- **`单位`**：用于阈值比较的 concentration unit。接受 `ppb` or `μg/m³`。使用数字阈值时必填（使用实体引用时无需填写）。
- **`条件通过条件`**：当目标为多个实体时，控制结果的组合方式：

  - **任意**：只要至少一个目标实体满足阈值，条件即通过（默认）。
  - **全部**：只有所有目标实体都满足阈值时，条件才通过。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，将此条件称为 `air_quality.is_so2_value`。基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: air_quality.is_so2_value
  target:
    entity_id: sensor.outdoor_so2
  options:
    threshold:
      type: above
      value:
        number: 40
        unit_of_measurement: "μg/m³"
    behavior: any
```

</details>

当室外 SO2 传感器读数高于 40 μg/m³ 时，此条件通过。

### YAML 中的选项

- **`threshold`**（`map`，必需）：实体读数与之比较的阈值：

  - `type: above`（不含边界）：设置一个最小值。读数必须严格高于阈值才能通过。
  - `type: below`（不含边界）：设置一个最大值。读数必须严格低于阈值才能通过。
  - `type: between`（含边界）：定义一个范围。读数必须介于两个边界之间，或等于其中之一，才能通过。
  - `type: outside`（不含边界）：定义一个范围之外的条件。读数必须超出任一边界才能通过。

  对于 `type: above` 和 `type: below`，请使用 `value`，并搭配 `number` 和 `unit_of_measurement`，或 `entity`。对于 `type: between` 和 `type: outside`，请使用 `value_min` 和 `value_max`，并各搭配 `number` 和 `unit_of_measurement`，或 `entity`。例如：

  ```yaml
  threshold:
    type: between
    value_min:
      entity: "input_number.so2_alert_level"
    value_max:
      number: "20"
      unit_of_measurement: "μg/m³"
  ```

  使用 `entity` 时，在条件被求值的时刻，其实时读数会被用作阈值，这让你可以动态地比较两个读数。Home Assistant 会将数值从实体的单位进行转换。如果实体没有单位，或其单位无法被 Home Assistant 转换，则条件不通过。
- **`behavior`**（`string`，可选，默认 `any`）：当目标为多个实体时，控制结果的组合方式：

  - `any`：只要至少一个目标实体达到阈值，条件即通过。
  - `all`：只有当所有目标实体都达到阈值时，条件才通过。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 sulphur dioxide sensor。

- **实体**：一个特定的 sulphur dioxide sensor，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 sulphur dioxide sensor。
- **区域**：某个房间或区域中的每个 sulphur dioxide sensor。
- **楼层**：某个楼层上的每个 sulphur dioxide sensor。
- **标签**：共享某个标签的每个 sulphur dioxide sensor。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 sulphur dioxide sensor。

### 多个目标时的行为

当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，**条件通过方式**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。
- **全部**：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。

## 须知

- 处于 `unavailable` 或 `unknown` 状态的 Sensors 会被跳过。使用 **Any** 时，只要其他目标 sensors 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 sensors 都匹配，条件才通过。如果所有目标 sensors 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

- 有关其他污染物条件，请参阅[二氧化氮数值](/home-assistant/conditions/air_quality.is_no2_value/)和[臭氧数值](/home-assistant/conditions/air_quality.is_ozone_value/)。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在早上出门前提醒你

如果你住在工业区附近，SO2 读数有时会在夜间骤升。此自动化会在早上 7:00 触发，并检查室外 SO2 水平。如果读数高于 40 μg/m³，你会收到一条建议你留在室内的通知。在空气清新的早晨，你可以不受打扰地出门。

- **触发器**：时间：07:00
- **条件**：二氧化硫数值
  - **目标**：室外 SO2 传感器
  - **阈值类型**：高于 40 μg/m³
  - **条件通过时**：任意
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>早晨 SO2 警告的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Morning SO2 warning"
  triggers:
    - trigger: time
      at: "07:00:00"
  conditions:
    - condition: air_quality.is_so2_value
      target:
        entity_id: sensor.outdoor_so2
      options:
        threshold:
          type: above
          value:
            number: 40
            unit_of_measurement: "μg/m³"
        behavior: any
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "SO2 is high outside"
        message: >
          Outdoor SO2 is above 40 μg/m³. Consider
          staying indoors this morning.
```

</details>

</details>

## 仍然遇到问题？

要找出条件未通过的原因，可以在自动化编辑器中实时检查该条件，并查看本次运行的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些方法都没有帮助，Home Assistant 社区可以快速为你提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖并附上你正在使用的条件以及你期望的结果，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
当你用通俗的语言描述自己的需求时，像 ChatGPT 或 Claude 这样的 AI 助手也能解释条件，或为你推荐合适的条件。
:::







## 相关条件

探索相关条件：



- [二氧化氮数值](/home-assistant/conditions/air_quality.is_no2_value/)：测试一个或多个实体的二氧化氮水平。




- [臭氧值](/home-assistant/conditions/air_quality.is_ozone_value/)：测试一个或多个实体的臭氧水平。

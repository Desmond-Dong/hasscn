---
title: 未检测到水汽
condition: moisture.is_not_detected
domain: moisture
description: 测试一个或多个水汽传感器是否未检测到水汽。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - moisture.is_detected
  - moisture.is_value
search: false
---

# 未检测到水汽

当其中一个或多个水汽二进制传感器处于干燥状态时，**未检测到水汽**条件通过。使用它可以在干燥条件下控制自动化的执行，例如仅当周围的漏水传感器干燥时才运行洗碗机，或者仅在该区域解除警报后才重置警报。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 进入 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 在搜索框中搜索并选择 **Moisture is not detected**。
5. 在 **Targets** 下（参见[目标（Targets）](#targets)），选择一个或多个漏水传感器、设备、区域（area）、楼层或标签。
6. 如果选择了多个目标，在 **Condition passes if** 下，选择 **Any** 或 **All**。
7. 在 **For at least** 下，你可以设置传感器必须保持干燥多长时间条件才通过。
8. 选择 **Save**。

### 用户界面中的选项

- **`Condition passes if`**：当目标为多个水汽传感器时，控制结果的组合方式。选择 **Any** 表示只要至少一个目标传感器干燥即通过，或选择 **All** 表示只有所有传感器都干燥才通过。
- **`For at least`**：传感器必须保持干燥多长时间条件才通过。默认值为 `0`（立即通过）。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `moisture.is_not_detected`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: moisture.is_not_detected
  target:
    entity_id: binary_sensor.dishwasher_leak
```

</details>

当洗碗机旁边的漏水传感器当前处于干燥状态时，此条件通过。

### YAML 中的选项

- **`behavior`**（`string`，可选，默认 `any`）：当目标为多个水汽传感器时，控制结果的组合方式：

  - `any`（默认）：只要至少一个目标传感器干燥即通过。
  - `all`：只有所有目标传感器都干燥才通过。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：传感器必须保持干燥多长时间条件才通过。接受 `HH:MM:SS` 格式的时间字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 moisture detector。

- **实体**：一个特定的 moisture detector，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 moisture detector。
- **区域**：某个房间或区域中的每个 moisture detector。
- **楼层**：某个楼层上的每个 moisture detector。
- **标签**：共享某个标签的每个 moisture detector。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 moisture detector。

### 多个目标时的行为

当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，**条件通过方式**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。
- **全部**：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。

## 了解更多

- 此条件适用于具有 **moisture** 设备类别的二进制传感器，例如水浸传感器。

- 处于 `unavailable` 或 `unknown` 状态的 Sensors 会被跳过。使用 **Any** 时，只要其他目标 sensors 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 sensors 都匹配，条件才通过。如果所有目标 sensors 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

- 要检查相反的状态，请使用[检测到水汽](/home-assistant/conditions/moisture.is_detected/)。
- 对于基于百分比的水汽读数（例如土壤湿度探头），请改用[水汽等级](/home-assistant/conditions/moisture.is_value/)。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：仅在没有漏水时启动洗碗机

当每天 22:00 的洗碗机启动时间到达时，只有当旁边的漏水传感器已保持干燥至少 10 分钟时才启动洗碗机。

- **触发器**：时间：22:00
- **条件**：未检测到水汽
  - **目标**：洗碗机漏水传感器
  - **For at least**：00:10:00
- **动作**：打开开关
  - **目标**：洗碗机智能插头

<details>
<summary>安全启动洗碗机的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Start dishwasher only if dry"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: moisture.is_not_detected
      target:
        entity_id: binary_sensor.dishwasher_leak
      options:
        for: "00:10:00"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.dishwasher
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



- [检测到水分](/home-assistant/conditions/moisture.is_detected/)：测试一个或多个水分传感器是否正在检测到水分。




- [湿度水平](/home-assistant/conditions/moisture.is_value/)：测试湿度值是高于阈值、低于阈值，还是在某个数值范围内。

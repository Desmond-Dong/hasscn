---
title: 设置生活热水循环计划
action: vicare.set_circulation_schedule
domain: vicare
description: 设置生活热水循环泵的计划。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - vicare.get_circulation_schedule
search: false
---

# 设置生活热水循环计划

使用此动作配置 Viessmann 设备上生活热水（<abbr title="domestic hot water">DHW</abbr>）循环泵的每周计划。循环泵让热水在管道中保持流动，从而更快地到达水龙头，但会增加能耗，因此大多数人只在实际需要即热式热水的时段运行它。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置循环计划：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在创建新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **那么执行** 部分，选择 **添加动作**。
5. 选择您要控制的设备。在 **按目标** 下（参见[目标](#targets)），选择您的 Viessmann 设备的热水器实体（entity）。
6. 在该目标显示的动作中，选择 **设置循环计划**。
7. 对于您要更改的每一天，添加该天的时间段。未填写的日期将保留其当前计划。
8. 选择 **保存**。

### UI 中的选项

- **`Monday`**（可选）：周一的循环时间段。每个时间段包含一个 **from**（开始）时间、一个 **to**（结束）时间和一个 **mode**（模式）。详情参见[须知](#good-to-know)。如果省略，周一将保留其当前计划。
- **`Tuesday`**（可选）：周二的循环时间段。如果省略，周二将保留其当前计划。
- **`Wednesday`**（可选）：周三的循环时间段。如果省略，周三将保留其当前计划。
- **`Thursday`**（可选）：周四的循环时间段。如果省略，周四将保留其当前计划。
- **`Friday`**（可选）：周五的循环时间段。如果省略，周五将保留其当前计划。
- **`Saturday`**（可选）：周六的循环时间段。如果省略，周六将保留其当前计划。
- **`Sunday`**（可选）：周日的循环时间段。如果省略，周日将保留其当前计划。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `vicare.set_circulation_schedule`。每个星期字段都是该天的时间段列表。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: vicare.set_circulation_schedule
  target:
    entity_id: water_heater.main_water_heater
  data:
    monday:
      - from: "06:00"
        to: "22:00"
        mode: "on"
    sunday: []
```

</details>

这会在周一从早上 6:00 到晚上 10:00 运行循环泵，并在周日将其关闭。其他所有日期保留其当前计划。

### YAML 中的选项

- **`monday`**（`list`，可选）：周一的循环时间段。每个时间段所需的字段参见[须知](#good-to-know)。 如果省略，周一将保留其当前计划。
- **`tuesday`**（`list`，可选）：周二的循环时间段。如果省略，周二将保留其当前计划。
- **`wednesday`**（`list`，可选）：周三的循环时间段。如果省略，周三将保留其当前计划。
- **`thursday`**（`list`，可选）：周四的循环时间段。如果省略，周四将保留其当前计划。
- **`friday`**（`list`，可选）：周五的循环时间段。如果省略，周五将保留其当前计划。
- **`saturday`**（`list`，可选）：周六的循环时间段。如果省略，周六将保留其当前计划。
- **`sunday`**（`list`，可选）：周日的循环时间段。如果省略，周日将保留其当前计划。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 water_heater 实体 运行动作。

- **实体**：一个特定的 water_heater 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 water_heater 实体。
- **区域**：某个房间或区域中的所有 water_heater 实体。
- **楼层**：某个楼层上的所有 water_heater 实体。
- **标签**：共享某个标签的所有 water_heater 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 water_heater 实体。

## 须知

每天列表中的每个时间段包含以下字段：

- `from`：必填。泵开启的时间，例如 `06:00` 或 `06:10`。时间必须以 10 分钟为间隔。
- `to`：必填。泵关闭的时间，以 10 分钟为间隔。一天结束时使用 `00:00` 或 `24:00`。它必须晚于 `from`。
- `mode`：必填。此时间段的循环模式：`on`（泵持续运行）、`cycles_5_25`（运行 5 分钟，停止 25 分钟）或 `cycles_5_10`（运行 5 分钟，停止 10 分钟）。在 UI 中，它们显示为 **On**、**5/25 cycles** 和 **5/10 cycles**。您的设备支持哪些模式因型号而异。如果您使用了设备不支持的模式，该动作将失败，错误消息会列出它支持的模式。

要关闭某一天的循环，请为该天传入一个空列表，例如 `sunday: []`。

每天的最大时间段数量取决于您的设备。如果超出限制，该动作将失败，错误消息来自您的设备。

要查看当前计划，请使用[获取循环计划](/home-assistant/actions/vicare.get_circulation_schedule/)动作。其响应以实体 ID 为键，每个热水器的值使用与此动作相同的格式。要恢复已保存的计划，请仅将该值作为 `data` 传入，例如 `data: "{{ saved['water_heater.main_water_heater'] }}"`，而不是整个响应。

并非所有设备都有循环泵。如果您的设备没有，该动作将失败，并显示设备不支持生活热水循环计划的错误。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：周末关闭循环

此自动化在每周五晚上关闭周六和周日的循环泵，例如当您周末通常不在家时。工作日的计划保持不变。

- **触发器**：时间
  - **时间**：`20:00:00`
  - **星期**：周五
- **动作**：Viessmann ViCare：设置循环计划
  - **目标**：主热水器
  - **周六** 和 **周日**：已选中，无时间段

<details>
<summary>显示示例 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn off circulation on weekends"
  triggers:
    - trigger: time
      at: "20:00:00"
      weekday: fri
  actions:
    - action: vicare.set_circulation_schedule
      target:
        entity_id: water_heater.main_water_heater
      data:
        saturday: []
        sunday: []
```

</details>

</details>

### 自动化：恢复周末计划

此自动化在每周一早上恢复周末的循环计划，以便泵在下一个周末再次运行。请调整时间以匹配您希望泵运行的时段。

- **触发器**：时间
  - **时间**：`06:00:00`
  - **星期**：周一
- **动作**：Viessmann ViCare：设置循环计划
  - **目标**：主热水器
  - **周六** 和 **周日**：一个时间段，从早上 8:00 到晚上 10:00，模式为 `on`

<details>
<summary>显示示例 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Restore weekend circulation schedule"
  triggers:
    - trigger: time
      at: "06:00:00"
      weekday: mon
  actions:
    - action: vicare.set_circulation_schedule
      target:
        entity_id: water_heater.main_water_heater
      data:
        saturday:
          - from: "08:00"
            to: "22:00"
            mode: "on"
        sunday:
          - from: "08:00"
            to: "22:00"
            mode: "on"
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



- [获取生活热水循环计划](/home-assistant/actions/vicare.get_circulation_schedule/)：获取生活热水循环泵的计划。

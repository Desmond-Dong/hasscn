---
title: 获取生活热水循环计划
action: vicare.get_circulation_schedule
domain: vicare
description: 获取生活热水循环泵的计划。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - vicare.set_circulation_schedule
search: false
---

# 获取生活热水循环计划

使用此动作读取 Viessmann 设备上生活热水（<abbr title="domestic hot water">DHW</abbr>）循环泵的每周计划。

此动作将结果返回到响应变量中，您可以在同一自动化或脚本的后续步骤中使用它，例如在更改计划之前保存它，并在以后恢复它。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取循环计划：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您的 Viessmann 设备的热水器实体。
6. 从该目标显示的动作中，选择 **Get circulation schedule**。
7. 在 **Response variable** 字段中，输入一个用于存储计划的名称，例如 `circulation`。您将在后续步骤中使用此名称来读取计划。
8. 选择 **Save**。

### 界面中的选项

除目标外，此动作没有其他附加选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `vicare.get_circulation_schedule`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: vicare.get_circulation_schedule
  target:
    entity_id: water_heater.main_water_heater
  response_variable: circulation
```

</details>

这会读取热水器的生活热水循环计划并将其存储在 `circulation` 中。

### YAML 中的选项

除目标外，此动作没有其他附加 YAML 选项。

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

## 响应数据

响应以每个目标热水器的实体 ID 为键。每个条目包含每个星期的一个列表，从 `monday` 到 `sunday`，按顺序列出当天的循环时段。每个时段包含以下字段：

- `from`：水泵开启的时间，例如 `06:00:00`。
- `to`：水泵关闭的时间。`24:00:00` 表示当天结束。
- `mode`：该时段的循环模式：`on`、`cycles_5_25` 或 `cycles_5_10`。

响应的简化示例如下：

```yaml
water_heater.main_water_heater:
  monday:
    - from: "05:30:00"
      to: "09:00:00"
      mode: "on"
    - from: "18:00:00"
      to: "20:00:00"
      mode: "on"
  tuesday: []
  # ... and so on until sunday
```

每个热水器的计划使用与[设置生活热水循环计划](/home-assistant/actions/vicare.set_circulation_schedule/)动作相同的格式，因此您可以原样传回。

## 了解更多

并非所有设备都有循环泵。如果您的设备没有，该动作将失败并报错，提示设备不支持生活热水循环计划。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：家中无人时暂停循环

此自动化在所有人离开时保存循环计划，关闭水泵，并在有人回家后恢复已保存的计划。

- **触发器**：数值状态越过阈值
  - **实体**：Home
  - **低于**：`1`
- **动作**：Viessmann ViCare: Get circulation schedule
  - **目标**：Main water heater
  - **响应变量**：`saved`
- **动作**：Viessmann ViCare: Set circulation schedule
  - **目标**：Main water heater
  - **Monday** 至 **Sunday**：已选中，无时段
- **动作**：等待触发器
  - **触发器**：数值状态越过阈值
    - **实体**：Home
    - **高于**：`0`
- **动作**：Viessmann ViCare: Set circulation schedule
  - **目标**：Main water heater
  - **Data**（YAML 模式下）：热水器已保存的计划，如示例 YAML 所示

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Pause circulation while nobody is home"
  triggers:
    - trigger: numeric_state
      entity_id: zone.home
      below: 1
  actions:
    - action: vicare.get_circulation_schedule
      target:
        entity_id: water_heater.main_water_heater
      response_variable: saved
    - action: vicare.set_circulation_schedule
      target:
        entity_id: water_heater.main_water_heater
      data:
        monday: []
        tuesday: []
        wednesday: []
        thursday: []
        friday: []
        saturday: []
        sunday: []
    - wait_for_trigger:
        - trigger: numeric_state
          entity_id: zone.home
          above: 0
    - action: vicare.set_circulation_schedule
      target:
        entity_id: water_heater.main_water_heater
      data: "{{ saved['water_heater.main_water_heater'] }}"
```

</details>

</details>

### 自动化：将今天的循环时段发送到您的手机

此自动化每天早上向您发送一条通知，包含循环泵今天运行的时间。

- **触发器**：时间
  - **在时间**：`07:00:00`
- **动作**：Viessmann ViCare: Get circulation schedule
  - **目标**：Main water heater
  - **响应变量**：`circulation`
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Send today's circulation slots"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: vicare.get_circulation_schedule
      target:
        entity_id: water_heater.main_water_heater
      response_variable: circulation
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          {% set day = now().strftime('%A') | lower %}
          {% set slots = circulation['water_heater.main_water_heater'][day] %}
          {% set ns = namespace(parts=[]) %}
          {% for slot in slots %}
          {% set ns.parts = ns.parts
            + [slot.from[:5] ~ '-' ~ slot.to[:5] ~ ' (' ~ slot.mode ~ ')'] %}
          {% endfor %}
          {{ ns.parts | join(', ') if ns.parts else 'No circulation today' }}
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



- [设置生活热水循环计划](/home-assistant/actions/vicare.set_circulation_schedule/)：设置生活热水循环泵的计划。

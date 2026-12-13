---
title: 关闭灯
action: light.turn_off
domain: light
description: 关闭一盏灯。可选择通过过渡效果使其渐暗，或在熄灭前让其短暂闪烁。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - light.turn_on
  - light.toggle
search: false
---

# 关闭灯

**关闭灯**（Turn off light）动作会关闭一盏灯。你可以立即将其关闭，添加过渡效果使其平滑渐暗，或让它在熄灭前短暂闪烁。

此动作适用于 Home Assistant 中的任何灯 实体，无论是单个灯泡、一组灯，还是智能灯具。如果灯已经处于关闭状态，调用此动作不会有任何效果。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中关闭一盏灯：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create** 来新建一个。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Turn off light**。
6. 在 **Targets** 下，选择你想要关闭的对象：
    - 要关闭特定的灯，请选择该实体。
    - 要关闭某个房间内的所有灯，请选择一个区域。
    - 要关闭某个楼层的所有灯，请选择一个楼层。
    - 要关闭共享某个标签的灯，请选择一个标签。
7. _可选_：设置 **Transition**。
8. _可选_：要让灯闪烁，请打开 **Additional options** 并设置 **Flash**。
   - 仅当所选灯支持闪烁时，才会显示 **Flash**。
9. 选择 **Save**。

### 界面中的选项

- **`Transition`**（可选）：灯渐暗所需的时长（以秒为单位）。使用此选项可实现平滑渐暗，而不是立即关闭。
- **`Flash`**（可选）：位于 **Additional options** 下。让灯在关闭前短暂闪烁，可选短闪或长闪。可用作视觉通知。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `light.turn_off`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: light.turn_off
  target:
    entity_id: light.kitchen
```

</details>

这会关闭 `light.kitchen`。

### YAML 中的选项

- **`transition`**（`integer`）：灯渐暗所需的时长（以秒为单位）。使用此选项可平滑调暗，而不是立即关闭。
- **`flash`**（`string`）：让灯在关闭前短暂闪烁。接受 `short` 或 `long`。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 light 实体 运行动作。

- **实体**：一个特定的 light 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 light 实体。
- **区域**：某个房间或区域中的所有 light 实体。
- **楼层**：某个楼层上的所有 light 实体。
- **标签**：共享某个标签的所有 light 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 light 实体。

## 了解更多

- **关闭灯**动作适用于任何灯 实体，例如灯泡、灯组、灯具或灯带。
- 如果灯已经处于关闭状态，调用此动作不会有任何效果。
- 并非所有灯都支持过渡效果或闪烁。Home Assistant 会静默跳过设备无法处理的选项。
- 要撤销此动作，请使用 [打开灯](/home-assistant/actions/light.turn_on/)。要通过一次调用在开和关之间切换灯的状态，请使用 [切换灯](/home-assistant/actions/light.toggle/)。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 动作：电影之夜结束时轻柔渐暗

让卧室的灯在五秒内渐暗，这比瞬间熄灭更适合作为电影的收尾方式。

- **动作**：关闭灯
  - **目标**：卧室的灯
  - **过渡**：`5` 秒

<details>
<summary>柔和渐暗的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: light.turn_off
  target:
    entity_id: light.bedroom
  data:
    transition: 5
```

</details>

</details>

### 动作：关闭某个楼层上的所有灯

以楼层而非特定实体为目标，Home Assistant 会将其解析为该楼层上的所有灯。

- **动作**：关闭灯
  - **目标**：一楼

<details>
<summary>关闭某层所有灯的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: light.turn_off
  target:
    floor_id: ground_floor
```

</details>

</details>

### 自动化：日出时关闭门廊灯

太阳升起时自动关闭门廊灯。在你已经上床睡觉或出门上班后，不再浪费电力。

- **触发器**：日出
- **动作**：关闭灯
  - **目标**：门廊灯

<details>
<summary>日出时关闭门廊灯的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Porch light off at sunrise"
  triggers:
    - trigger: sun.sunrise
  actions:
    - action: light.turn_off
      target:
        entity_id: light.porch
```

</details>

</details>

### 自动化：家中无人时关闭所有灯

当最后一个人离开家时，关闭家中所有的灯。这是一种无需费心即可节能的简单方法。

- **触发器**：地理位置区域占用已清空
  - **地理位置区域**：Home (`zone.home`)
- **动作**：关闭灯
  - **目标**：所有灯（按标签）

<details>
<summary>无人在家时关闭所有灯的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Lights off when everyone leaves"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
  actions:
    - action: light.turn_off
      target:
        label_id: all_lights
```

</details>

</details>

### 自动化：睡前渐暗

在晚上 11 点，让客厅里的所有灯在十秒内渐暗。这比拨动开关更能平静地结束一天。

- **触发器**：时间：23:00
- **动作**：关闭灯
  - **目标**：客厅
  - **过渡**：`10` 秒

<details>
<summary>就寝渐暗的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Bedtime fade-out"
  triggers:
    - trigger: time
      at: "23:00:00"
  actions:
    - action: light.turn_off
      target:
        area_id: living_room
      data:
        transition: 10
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



- [打开灯光](/home-assistant/actions/light.turn_on/)：打开灯光。可选择设置亮度、颜色、色温、效果或过渡时间。




- [切换灯](/home-assistant/actions/light.toggle/)：在开和关之间切换灯的状态。如果灯是关的，就将其打开；如果是开的，就将其关闭。

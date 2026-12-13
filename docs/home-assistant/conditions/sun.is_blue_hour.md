---
title: 处于蓝调时刻
condition: sun.is_blue_hour
domain: sun
description: 测试当前是否处于蓝调时刻，可选指定特定时段。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - sun.is_golden_hour
  - sun.is_evening_twilight
  - sun.is_morning_twilight
search: false
---

# 处于蓝调时刻

**处于蓝调时刻**条件在蓝调时刻（blue hour）期间通过。蓝调时刻是晨昏蒙影中较深的部分，即日出前和日落后天空呈现浓郁蓝色的时段。蓝调时刻是太阳高度角位于地平线以下 6° 到 4° 之间的时段，紧接在黄金时刻（golden hour）之下。您可以匹配任意蓝调时刻，也可以将其限定为早晨或傍晚。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)进行计算。

您可以用它在那段短暂的蓝色光线窗口期间运行自动化，例如在天空变暗时打开花园或小径照明，或在太阳完全落下后启动一个宁静的傍晚场景。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**处于蓝调时刻**。
5. 在**时段**下，选择**任意**、**早晨**或**傍晚**。
6. 选择**保存**。

### 界面中的选项

- **`Period`**：哪个蓝调时刻通过该条件：

  - **任意**：早晨和傍晚的蓝调时刻均通过。这是默认值。
  - **早晨**：仅日出前的蓝调时刻，此时太阳正在升起。
  - **傍晚**：仅日落后的蓝调时刻，此时太阳正在下落。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `sun.is_blue_hour`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: sun.is_blue_hour
```

</details>

这会在任意蓝调时刻通过。若要仅匹配早晨或傍晚，请添加 `period` 选项：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: sun.is_blue_hour
  options:
    period: evening
```

</details>

### YAML 中的选项

- **`period`**（`string`，可选，默认 `any`）：哪个蓝调时刻通过该条件。接受 `any`（早晨和傍晚的蓝调时刻均通过）、`morning`（日出前的蓝调时刻，此时太阳正在升起）或 `evening`（日落后的蓝调时刻，此时太阳正在下落）。

## 了解更多

- 此条件不使用目标。它会检查您配置的家庭位置处的太阳状态。
- 蓝调时刻是太阳高度角位于 -6° 到 -4° 之间的时段。若要测试太阳高度角是否略高于此范围（-4° 到 6° 之间），请使用[处于黄金时刻](/home-assistant/conditions/sun.is_golden_hour/)。
- 蓝调时刻位于民用晨昏蒙影之内。若要使用更宽泛的晨昏蒙影时段，请使用[处于早晨晨昏蒙影](/home-assistant/conditions/sun.is_morning_twilight/)和[处于傍晚晨昏蒙影](/home-assistant/conditions/sun.is_evening_twilight/)。
- 蓝调时刻的长度随年份和您的纬度而变化。在极地附近，它可能持续更长时间，或在某些日子不会出现，此时该条件不会通过。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在傍晚蓝调时刻打开花园灯

当有人在傍晚蓝调时刻在家时，打开花园灯，让院子在天空变暗时保持照明。

- **触发器**：状态改变
  - **实体**：Alex person
  - **到**：Home
- **条件**：处于蓝调时刻
  - **时段**：傍晚
- **动作**：打开灯
  - **目标**：花园灯

<details>
<summary>蓝调时刻花园灯光的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Garden lights during blue hour"
  triggers:
    - trigger: state
      entity_id: person.alex
      to: "home"
  conditions:
    - condition: sun.is_blue_hour
      options:
        period: evening
  actions:
    - action: light.turn_on
      target:
        entity_id: light.garden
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



- [黄金时刻](/home-assistant/conditions/sun.is_golden_hour/)：测试当前是否处于黄金时刻，可选指定时段。




- [处于傍晚暮色](/home-assistant/conditions/sun.is_evening_twilight/)：测试当前是否处于傍晚暮色，可选指定暮色类型。




- [处于晨曦时段](/home-assistant/conditions/sun.is_morning_twilight/)：测试当前是否处于晨曦时段，可选指定具体类型。

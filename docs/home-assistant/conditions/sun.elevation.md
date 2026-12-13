---
title: 太阳高度角
condition: sun.elevation
domain: sun
description: 将太阳的高度角与您设置的阈值进行比较。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - sun.is_up
  - sun.is_set
  - sun.is_night
search: false
---

# 太阳高度角

当太阳的高度角满足您设置的阈值时，**太阳高度角**（Sun elevation）条件通过。高度角是太阳与地平线之间的角度：0° 表示正好在地平线上，正值表示在地平线之上，负值表示在地平线之下。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)来计算这个角度。

由于高度角跟踪的是太阳的真实位置，它能随季节变化而调整，这是固定的时钟时间无法做到的。您可以用它根据太阳实际的高低来控制自动化，例如只在太阳低到足以产生眩光时才关闭窗帘。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 在搜索框中搜索并选择 **Sun elevation**。
5. 在 **Threshold type** 下，选择高度角的比较方式：
   - 选择 **Above** 或 **Below**，并输入以度为单位的角度。
   - 选择 **In range**，并输入下限和上限角度。
   - 选择 **Outside range**，并输入下限和上限角度。
   - 对于每个选项，您可以输入固定的角度值（以度为单位），或引用一个传感器实体（entity）或保存该角度的[数字辅助元素](/home-assistant/integrations/input_number/)实体。
6. 选择 **Save**。

### 界面中的选项

- **`Threshold type`**：太阳高度角的比较方式。角度以度为单位，0° 为地平线，正值在地平线之上，负值在地平线之下。

  - **Above**（不含边界）：当高度角严格大于该角度时通过。
  - **Below**（不含边界）：当高度角严格小于该角度时通过。
  - **In range**（含边界）：当高度角介于两个角度之间或等于其中之一时通过。
  - **Outside range**（不含边界）：当高度角超出任一角度时通过。

  对于每种模式，您可以输入固定的角度值（以度为单位），或引用一个传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `sun.elevation`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: sun.elevation
  options:
    threshold:
      type: below
      value:
        number: 4
```

</details>

当太阳高度角低于 4° 时通过，这通常是"天色渐暗"的常用替代条件。

### YAML 中的选项

- **`threshold`**（`map`，必需）：太阳高度角的比较方式。角度以度为单位。

  - `type: above`（不含边界）：当高度角严格大于 `value` 时通过。`value` 可使用 `number` 键（固定的角度值，以度为单位）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
  - `type: below`（不含边界）：当高度角严格小于 `value` 时通过。`value` 可使用 `number` 键（固定的角度值，以度为单位）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
  - `type: between`（含边界）：当高度角介于 `value_min` 和 `value_max` 之间或等于其中之一时通过。两者都需提供，各自使用 `number` 键（固定的角度值，以度为单位）或 `entity` 键。
  - `type: outside`（不含边界）：当高度角低于 `value_min` 或高于 `value_max` 时通过。两者都需提供，各自使用 `number` 键（固定的角度值，以度为单位）或 `entity` 键。

## 了解更多

- 此条件不使用目标。它始终检查您配置的家庭位置处的太阳。
- 0° 左右的阈值大致对应日出和日落。对于这些情况，[Sun is up](/home-assistant/conditions/sun.is_up/) 和 [Sun is set](/home-assistant/conditions/sun.is_set/) 更简单。当您需要特定角度时，再使用**太阳高度角**。
- 太阳能达到的最大高度角取决于您的纬度和一年中的时间，因此请选择在您所在位置太阳实际能达到的角度。
- 当您使用实体作为阈值时，其值会在条件运行时读取，而不会被持续跟踪。相反，每次自动化触发时都会重新评估该实体的值。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：仅在太阳较低时关闭窗帘

当露台有人时，关闭朝西的窗帘，但仅在太阳位置较低（高度角低于 15°）、产生最多眩光时才执行。

- **触发器**：状态改变
  - **实体**：露台占用传感器
  - **到**：Detected
- **条件**：太阳高度角（低于 15°）
- **动作**：关闭遮盖物（cover）
  - **目标**：朝西的窗帘

<details>
<summary>基于眩光的窗帘控制的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Close blinds against low sun"
  triggers:
    - trigger: state
      entity_id: binary_sensor.patio_occupancy
      to: "on"
  conditions:
    - condition: sun.elevation
      options:
        threshold:
          type: below
          value:
            number: 15
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.west_blinds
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



- [太阳已升起](/home-assistant/conditions/sun.is_up/)：测试太阳是否已升起。




- [太阳已落山](/home-assistant/conditions/sun.is_set/)：测试太阳是否已落山。




- [夜晚](/home-assistant/conditions/sun.is_night/)：测试当前是否为夜晚。

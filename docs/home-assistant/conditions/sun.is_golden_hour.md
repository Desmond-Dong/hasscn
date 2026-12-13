---
title: 黄金时刻
condition: sun.is_golden_hour
domain: sun
description: 测试当前是否处于黄金时刻，可选指定时段。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - sun.is_blue_hour
  - sun.is_up
  - sun.elevation
search: false
---

# 黄金时刻

**黄金时刻**（It is golden hour）条件在黄金时刻期间通过，即日出和日落前后太阳位置较低、光线温暖柔和的时段。黄金时刻是太阳高度角介于地平线下 4° 到地平线上 6° 之间的时段。您可以匹配任意黄金时刻，也可以仅限定为早晨或傍晚。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)进行计算。

您可以用它来只在温暖低角度的光线持续期间运行自动化，例如设置温馨的场景、将灯光调暗以配合室外氛围，或因低角度阳光而放下百叶窗。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 在搜索框中搜索并选择 **It is golden hour**。
5. 在 **Period** 下，选择 **Any**、**Morning** 或 **Evening**。
6. 选择 **Save**。

### 界面中的选项

- **`Period`**：哪个黄金时刻使条件通过：

  - **Any**：早晨和傍晚的黄金时刻均可。这是默认值。
  - **Morning**：仅限日出前后、太阳正在升起的黄金时刻。
  - **Evening**：仅限日落前后、太阳正在下落的黄金时刻。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `sun.is_golden_hour`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: sun.is_golden_hour
```

</details>

这会在任意黄金时刻通过。若只想匹配早晨或傍晚，请添加 `period` 选项：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: sun.is_golden_hour
  options:
    period: evening
```

</details>

### YAML 中的选项

- **`period`**（`string`，可选，默认 `any`）：哪个黄金时刻使条件通过。接受 `any`（早晨和傍晚的黄金时刻均可）、`morning`（日出前后、太阳正在升起的黄金时刻）或 `evening`（日落前后、太阳正在下落的黄金时刻）。

## 了解更多

- 此条件不使用目标。它会检查您所配置家庭位置处的太阳状态。
- 黄金时刻是太阳高度角介于 -4° 和 6° 之间的时段。若要测试太阳高度角略低于此范围（介于 -6° 和 -4° 之间），请使用[蓝色时刻](/home-assistant/conditions/sun.is_blue_hour/)。
- 早晨的黄金时刻发生在太阳升起时，傍晚的黄金时刻发生在太阳下落时。若要单独区分两者，请使用[太阳正在升起](/home-assistant/conditions/sun.is_ascending/)和[太阳正在下落](/home-assistant/conditions/sun.is_descending/)。
- 黄金时刻的长度随年份和纬度变化。在极地附近，它可能持续更久，或在某些日子不会出现，此时条件不会通过。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：傍晚黄金时刻温暖客厅

在傍晚黄金时刻检测到客厅有人移动时，以暖色打开灯具，使室内光线与室外低角度的阳光相匹配。

- **触发器**：状态改变
  - **实体**：客厅人体传感器
  - **To**：Detected
- **条件**：It is golden hour
  - **Period**：Evening

- **动作**：打开灯
  - **目标**：客厅灯具

<details>
<summary>黄金时刻的暖光的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Warm living room during golden hour"
  triggers:
    - trigger: state
      entity_id: binary_sensor.living_room_motion
      to: "on"
  conditions:
    - condition: sun.is_golden_hour
      options:
        period: evening
  actions:
    - action: light.turn_on
      target:
        entity_id: light.living_room_lamps
      data:
        color_temp_kelvin: 2700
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



- [处于蓝调时刻](/home-assistant/conditions/sun.is_blue_hour/)：测试当前是否处于蓝调时刻，可选指定特定时段。




- [太阳已升起](/home-assistant/conditions/sun.is_up/)：测试太阳是否已升起。




- [太阳高度角](/home-assistant/conditions/sun.elevation/)：将太阳的高度角与您设置的阈值进行比较。

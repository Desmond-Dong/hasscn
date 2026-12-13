---
title: 月相
condition: moon.is_phase
domain: moon
description: 测试月亮当前是否处于特定月相。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - moon.is_waxing
  - moon.is_waning
search: false
---

# 月相

当月亮当前处于你选择的月相（例如满月或新月）时，**月相**条件通过。Home Assistant 根据日期计算月相，因此不需要账户、不需要互联网连接，也不需要位置信息。

可以用它根据农历月来控制自动化，例如只在满月当晚运行某个场景，或者除非是新月否则跳过某个例行任务。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**月相**。
5. 在**月相**下，选择要测试的月相。
6. 选择**保存**。

### 界面中的选项

- **`Phase`**：条件要测试的月相。从**新月**、**满月**到**残月**，八个相位中选择一个。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `moon.is_phase`。使用 `phase` 选项设置要测试的月相：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: moon.is_phase
  options:
    phase: full_moon
```

</details>

当月亮为满月时，此条件通过。

### YAML 中的选项

- **`phase`**（`string`，必需）：要测试的月相。接受 `new_moon`、`waxing_crescent`、`first_quarter`、`waxing_gibbous`、`full_moon`、`waning_gibbous`、`last_quarter` 或 `waning_crescent` 之一。

## 了解更多

- 此条件不使用目标。它检查的是月相，而月相在地球上任何地方都相同，因此不依赖于你的[家庭位置](/home-assistant/docs/configuration/basic/)。
- 这是一个时间点检查。它反映的是自动化运行那一刻的月相。
- 月相基于日期计算，因此每天最多变化一次。
- 如果要测试月亮的盈亏趋势而不是单一月相，请使用[月亮渐盈](/home-assistant/conditions/moon.is_waxing/)或[月亮渐亏](/home-assistant/conditions/moon.is_waning/)。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：满月花园灯

天黑后在花园中检测到移动时，打开花园灯，但仅在满月当晚执行。

- **触发器**：状态改变
  - **实体**：花园移动二进制传感器
  - **到**：On
- **条件**：月相
  - **月相**：满月
- **动作**：打开灯
  - **目标**：花园灯

<details>
<summary>满月花园灯的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Full moon garden lights"
  triggers:
    - trigger: state
      entity_id: binary_sensor.garden_motion
      to: "on"
  conditions:
    - condition: moon.is_phase
      options:
        phase: full_moon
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



- [月亮渐盈](/home-assistant/conditions/moon.is_waxing/)：测试月亮是否处于渐盈阶段。




- [月亮正在亏缺](/home-assistant/conditions/moon.is_waning/)：测试月亮是否正在亏缺。

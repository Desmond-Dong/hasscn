---
title: 处于晨曦时段
condition: sun.is_morning_twilight
domain: sun
description: 测试当前是否处于晨曦时段，可选指定具体类型。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - sun.is_evening_twilight
  - sun.is_up
  - sun.is_night
search: false
---

# 处于晨曦时段

**处于晨曦时段**（It is morning twilight）条件在日出前天空逐渐变亮的时段内通过，此时太阳位于地平线以下，但天空已不再完全黑暗。您可以匹配任意晨曦时段，也可以将其限定为特定阶段：民用（civil）、航海（nautical）或天文（astronomical）。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)进行计算。

您可以用它在黎明前的时段运行自动化，例如启动温和的唤醒流程，或在天色开始变亮时升起窗帘。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 在搜索框中搜索并选择 **It is morning twilight**。
5. 在 **Twilight type** 下，选择 **Any**、**Civil**、**Nautical** 或 **Astronomical**。
6. 选择 **Save**。

### 界面中的选项

- **`Twilight type`**：哪个晨曦阶段可以通过该条件：

  - **Any**：任意晨曦时段，从夜晚结束到日出。这是默认值。
  - **Civil**：太阳位于地平线以下 6° 到日出之间。最亮的晨曦。
  - **Nautical**：太阳位于地平线以下 12° 到 6° 之间。
  - **Astronomical**：太阳位于地平线以下 18° 到 12° 之间。最暗的晨曦，最接近夜晚。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `sun.is_morning_twilight`。基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: sun.is_morning_twilight
```

</details>

这会在任意晨曦时段通过。要匹配特定阶段，请添加 `type` 选项：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: sun.is_morning_twilight
  options:
    type: civil
```

</details>

### YAML 中的选项

- **`type`**（`string`，可选，默认 `any`）：哪个晨曦阶段可以通过该条件。接受 `any`（到日出前的任意晨曦时段）、`civil`（太阳位于地平线以下 6° 到日出之间）、`nautical`（地平线以下 12° 到 6° 之间）或 `astronomical`（地平线以下 18° 到 12° 之间）。

## 了解更多

- 此条件不使用目标。它检查您配置的家庭位置的太阳状态。
- 晨曦是白昼升起的一侧。日落后对应的时段是[处于暮光时段](/home-assistant/conditions/sun.is_evening_twilight/)。
- 各阶段是层层递进的：天文晨曦最暗且最先出现，然后是航海晨曦，然后是民用晨曦，日出时[太阳升起](/home-assistant/conditions/sun.is_up/)。**Any** 涵盖全部三个阶段。
- 晨曦的时长随年份和纬度变化。在极地附近，某些日子可能不会出现某个阶段，此时该条件不会通过。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：民用晨曦时的温和唤醒灯

当卧室检测到移动时，在民用晨曦时段让卧室灯渐亮，让您随天色变亮自然醒来。

- **触发器**：状态改变
  - **实体**：卧室移动传感器
  - **To**：Detected
- **条件**：处于晨曦时段（Civil）
- **动作**：打开灯（低亮度）
  - **目标**：卧室灯

<details>
<summary>黎明前的唤醒灯的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Wake-up light at civil dawn"
  triggers:
    - trigger: state
      entity_id: binary_sensor.bedroom_motion
      to: "on"
  conditions:
    - condition: sun.is_morning_twilight
      options:
        type: civil
  actions:
    - action: light.turn_on
      target:
        entity_id: light.bedroom
      data:
        brightness_pct: 20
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



- [处于傍晚暮色](/home-assistant/conditions/sun.is_evening_twilight/)：测试当前是否处于傍晚暮色，可选指定暮色类型。




- [太阳已升起](/home-assistant/conditions/sun.is_up/)：测试太阳是否已升起。




- [夜晚](/home-assistant/conditions/sun.is_night/)：测试当前是否为夜晚。

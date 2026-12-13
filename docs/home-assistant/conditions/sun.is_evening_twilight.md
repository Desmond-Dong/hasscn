---
title: 处于傍晚暮色
condition: sun.is_evening_twilight
domain: sun
description: 测试当前是否处于傍晚暮色，可选指定暮色类型。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - sun.is_morning_twilight
  - sun.is_set
  - sun.is_night
search: false
---

# 处于傍晚暮色

**处于傍晚暮色**（It is evening twilight）条件在日落后天色逐渐变暗的时段内通过，此时太阳已在地平线以下，但天空尚未完全变黑。你可以匹配任意傍晚暮色，也可以将其限定为特定阶段：民用（civil）、航海（nautical）或天文（astronomical）。Home Assistant 会根据你的[家庭位置](/home-assistant/docs/configuration/basic/)进行计算。

可以使用它在日落后的这段时间运行自动化，例如在天色渐暗时切换到夜间照明或关闭百叶窗。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 在搜索框中搜索并选择 **It is evening twilight**。
5. 在 **Twilight type** 下，选择 **Any**、**Civil**、**Nautical** 或 **Astronomical**。
6. 选择 **Save**。

### 界面中的选项

- **`Twilight type`**：傍晚暮色的哪个阶段会通过该条件：

  - **Any**：任意暮色，从日落到夜晚开始。这是默认值。
  - **Civil**：太阳位于日落到地平线以下 6° 之间。这是最亮的暮色。
  - **Nautical**：太阳位于地平线以下 6° 到 12° 之间。
  - **Astronomical**：太阳位于地平线以下 12° 到 18° 之间。这是最暗的暮色，最接近夜晚。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `sun.is_evening_twilight`。基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: sun.is_evening_twilight
```

</details>

这会在任意傍晚暮色期间通过。要匹配特定阶段，请添加 `type` 选项：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: sun.is_evening_twilight
  options:
    type: civil
```

</details>

### YAML 中的选项

- **`type`**（`string`，可选，默认 `any`）：傍晚暮色的哪个阶段会通过该条件。接受 `any`（日落后的任意暮色）、`civil`（太阳位于日落到地平线以下 6° 之间）、`nautical`（地平线以下 6° 到 12° 之间）或 `astronomical`（地平线以下 12° 到 18° 之间）。

## 了解更多

- 此条件不使用目标。它会检查你配置的家庭位置处的太阳状态。
- 傍晚暮色是一天中下沉的一侧。日出前对应的时段是[处于清晨暮色](/home-assistant/conditions/sun.is_morning_twilight/)。
- 各阶段是依次进行的：日落后先是民用，然后是航海，接着是天文，最后是[处于夜晚](/home-assistant/conditions/sun.is_night/)。**Any** 涵盖全部三个阶段。
- 暮色的时长会随季节和纬度变化。在极地附近，某些日子可能不会出现某个阶段，此时该条件不会通过。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：黄昏时切换到夜间照明

当客厅在民用傍晚暮色期间有人活动时，将灯光切换到温暖的夜间场景。

- **触发器**：状态改变
  - **实体**：客厅占用传感器
  - **到**：Detected
- **条件**：It is evening twilight (Civil)
- **动作**：激活场景
  - **目标**：客厅夜间场景

<details>
<summary>黄昏时分的傍晚照明的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Evening lighting at dusk"
  triggers:
    - trigger: state
      entity_id: binary_sensor.living_room_occupancy
      to: "on"
  conditions:
    - condition: sun.is_evening_twilight
      options:
        type: civil
  actions:
    - action: scene.turn_on
      target:
        entity_id: scene.living_room_evening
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



- [处于晨曦时段](/home-assistant/conditions/sun.is_morning_twilight/)：测试当前是否处于晨曦时段，可选指定具体类型。




- [太阳已落山](/home-assistant/conditions/sun.is_set/)：测试太阳是否已落山。




- [夜晚](/home-assistant/conditions/sun.is_night/)：测试当前是否为夜晚。

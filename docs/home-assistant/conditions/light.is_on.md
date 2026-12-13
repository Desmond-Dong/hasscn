---
title: 灯已打开
condition: light.is_on
domain: light
description: 测试一个或多个灯当前是否已打开。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - light.is_off
  - light.is_brightness
search: false
---

# 灯已打开

当灯的实体当前处于打开状态时，**灯已打开**条件通过。使用它可以限制自动化，使其仅在特定灯（或所有目标灯）已经点亮时才运行。

当您以多个灯为目标时，条件的**行为**选项控制检查结果如何组合。您可以要求任意一个目标灯已打开，或要求所有灯都已打开。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**灯已打开**。
5. 在**目标**下，选择灯实体、区域、楼层或标签。
6. 在**条件通过条件**下，选择**任意**或**全部**，以控制以多个灯为目标时检查的行为。
7. 选择**保存**。

### 用户界面中的选项

- **`Condition passes if`**：当以多个灯为目标时，控制结果如何组合。选择**任意**表示只要至少一个目标灯已打开即通过，或选择**全部**表示只有所有目标灯都已打开才通过。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `light.is_on`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: light.is_on
  target:
    entity_id: light.living_room
```

</details>

当客厅灯当前已打开时，此条件通过。

### YAML 中的选项

- **`behavior`**（`string`，可选，默认 `any`）：当以多个灯为目标时，控制结果如何组合。接受 `all` 或 `any`。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 light 实体。

- **实体**：一个特定的 light 实体，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 light 实体。
- **区域**：某个房间或区域中的每个 light 实体。
- **楼层**：某个楼层上的每个 light 实体。
- **标签**：共享某个标签的每个 light 实体。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 light 实体。

## 了解更多

- 处于 `unavailable` 或 `unknown` 状态的 Lights 会被跳过。使用 **Any** 时，只要其他目标 lights 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 lights 都匹配，条件才通过。如果所有目标 lights 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

- 若要改为在灯关闭时限制自动化，请使用[灯已关闭](/home-assistant/conditions/light.is_off/)。
- 如果还想检查灯的亮度是否达到某个阈值，请配合[灯亮度](/home-assistant/conditions/light.is_brightness/)使用。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：仅在客厅已点亮时播报门铃

当门铃响起时，仅在客厅灯已打开的情况下通过客厅音箱播报。房间无人时保持家中安静。

- **触发器**：状态改变：门铃按钮被按下
- **条件**：灯已打开
- **目标**：客厅灯
- **条件通过条件**：任意
- **动作**：播放媒体

<details>
<summary>按灯光状态触发的门铃播报的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Doorbell announce when living room lit"
  triggers:
    - trigger: state
      entity_id: binary_sensor.doorbell
      to: "on"
  conditions:
    - condition: light.is_on
      target:
        entity_id: light.living_room
      options:
        behavior: any
  actions:
    - action: media_player.play_media
      target:
        entity_id: media_player.living_room
      data:
        media_content_id: "media-source://tts/cloud?message=Someone+is+at+the+door"
        media_content_type: music
        announce: true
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



- [灯已关闭](/home-assistant/conditions/light.is_off/)：测试一个或多个灯是否处于关闭状态。




- [灯光亮度](/home-assistant/conditions/light.is_brightness/)：测试一个或多个灯的亮度。

---
title: 太阳高度角变化
trigger: sun.elevation_changed
domain: sun
description: 每当太阳高度角变化时触发，可选择限制在你设置的阈值或范围内。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - sun.elevation_crossed_threshold
  - sun.solar_noon
  - sun.solar_midnight
search: false
---

# 太阳高度角变化

**太阳高度角变化**触发器在太阳高度角变化时触发。高度角是太阳与地平线之间的角度：0° 正好在地平线上，正值在地平线之上，负值在地平线之下。Home Assistant 会随着太阳在天空中移动而持续重新计算高度角。

使用阈值类型来筛选哪些变化是重要的。你可以对任何变化做出反应，也可以只对高于某个角度、低于某个角度、在某个范围内或范围外的变化做出反应。这对于记录太阳的运行轨迹，或用于在太阳停留在天空特定区域时做出响应的自动化非常有用。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当** 部分，选择 **添加触发器**。
4. 在搜索框中搜索并选择 **太阳高度角变化**。
5. 在 **阈值类型** 下，配置哪些变化会触发该触发器：
   - 选择 **任何变化**，无论数值如何，每次高度角变化都会触发。
   - 选择 **高于** 或 **低于** 并输入以度为单位的角度，仅当新高度角高于或低于该角度时触发。
   - 选择 **在范围内** 并输入下限和上限角度，仅当新高度角落在该范围内时触发。
   - 选择 **在范围外** 并输入下限和上限角度，仅当新高度角在该范围之外时触发。
   - 对于除 **任何变化** 之外的每个选项，你可以输入以度为单位的角度，或引用保存该角度的传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体。
6. 选择 **保存**。

### 用户界面中的选项

- **`Threshold type`**：控制哪些变化会触发该触发器。角度以度为单位，其中 0° 为地平线，正值在地平线之上，负值在地平线之下。

  - **任何变化**：任何高度角变化都会触发，无论数值如何。
  - **高于** 或 **低于**（不含边界）：仅当新高度角严格高于或低于该角度时触发。
  - **在范围内**（含边界）：当新高度角介于两个角度之间或等于其中之一时触发。
  - **在范围外**（不含边界）：当新高度角低于下限角度或高于上限角度时触发。

  对于除 **任何变化** 之外的每种模式，你可以输入以度为单位的角度，或引用传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，此触发器写作 `sun.elevation_changed`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: sun.elevation_changed
  options:
    threshold:
      type: any
```

</details>

这会在每次高度角变化时触发。若要仅在新高度角高于某个角度时触发，请使用 `type: above` 并指定一个值：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: sun.elevation_changed
  options:
    threshold:
      type: above
      value:
        number: 30
```

</details>

### YAML 中的选项

- **`threshold`**（`map`，必需）：一个映射，定义哪种类型的变化会触发该触发器。角度以度为单位。

  - `type: any`：任何变化都会触发（无需其他键）。
  - `type: above`（不含边界）：当新高度角严格高于 `value` 时触发。`value` 需提供 `number` 键（以度为单位的角度）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
  - `type: below`（不含边界）：当新高度角严格低于 `value` 时触发。`value` 需提供 `number` 键（以度为单位的角度）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
  - `type: between`（含边界）：当新高度角介于 `value_min` 和 `value_max` 之间或等于其中之一时触发。两者都需提供，各自使用 `number` 键（以度为单位的角度）或 `entity` 键。
  - `type: outside`（不含边界）：当新高度角低于 `value_min` 或高于 `value_max` 时触发。两者都需提供，各自使用 `number` 键（以度为单位的角度）或 `entity` 键。

## 了解更多

- 此触发器不使用目标。它始终监测你配置的家庭位置的太阳。
- 高度角更新频繁，因此 **任何变化** 和各阈值类型会在太阳移动时反复触发。如果你只想对某个角度的单次跨越做出反应，请改用[太阳高度角越过阈值](/home-assistant/triggers/sun.elevation_crossed_threshold/)。
- 太阳能达到的最大高度角取决于你的纬度和一年中的时间，因此请选择太阳在你的位置实际能达到的阈值角度。
- 若要使用命名的晨昏阶段而非原始角度，请使用[黎明](/home-assistant/triggers/sun.dawn/)和[黄昏](/home-assistant/triggers/sun.dusk/)。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

此触发器没有可更改的目标实体。要测试它，请等待太阳移动，或临时设置一个太阳即将越过的阈值。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：太阳高照时调暗灯光

当太阳高度角保持在 30° 以上时，将客厅灯光调暗，以便在日光充足时节省能源。

- **触发器**：太阳高度角变化
  - **阈值类型**：高于（30°）
- **动作**：打开灯（亮度 30%）
  - **目标**：客厅灯光

<details>
<summary>太阳高照时调暗灯光的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Dim lights while the sun is high"
  triggers:
    - trigger: sun.elevation_changed
      options:
        threshold:
          type: above
          value:
            number: 30
  actions:
    - action: light.turn_on
      target:
        entity_id: light.living_room
      data:
        brightness_pct: 30
```

</details>

</details>

## 仍然没有解决？

要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 **未触发** 的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖，说明你正在使用的触发器以及期望发生的情况，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。
:::










## 相关触发器

探索相关触发器：



- [太阳高度角越过阈值](/home-assistant/triggers/sun.elevation_crossed_threshold/)：当太阳高度角越过你设定的阈值时触发。




- [太阳正午](/home-assistant/triggers/sun.solar_noon/)：当太阳到达最高点时触发。




- [太阳午夜](/home-assistant/triggers/sun.solar_midnight/)：当太阳到达其最低点时触发。

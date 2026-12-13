---
title: 蓝调时刻结束
trigger: sun.blue_hour_ended
domain: sun
description: 在蓝调时刻结束时触发，可以是早晨、傍晚，或两者中的任一时刻。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - sun.blue_hour_started
  - sun.golden_hour_ended
  - sun.dusk
search: false
---

# 蓝调时刻结束

**蓝调时刻结束**触发器在蓝调时刻结束时触发。蓝调时刻是日出前和日落后那段深蓝色的暮光时段，此时太阳高度角位于地平线以下 6° 到 4° 之间，紧接在黄金时刻之后。您可以对早晨蓝调时刻的结束、傍晚蓝调时刻的结束，或两者都做出反应。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)计算每天的确切时间。

您可以用它在傍晚天空变暗后切换到完整的夜间模式，或在早晨蓝调时刻让位于日出前的金色光芒时，逐渐关闭夜间照明。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Blue hour ended**。
5. 在 **Period** 下，选择 **Any**、**Morning** 或 **Evening**。
6. 可选：设置偏移量，以便在蓝调时刻结束之前或之后触发：
   - 在 **Offset** 下，选择 **Before** 或 **After**。
   - 在 **Duration** 下，输入距离蓝调时刻结束多长时间触发，例如 10 分钟。
7. 选择 **Save**。

### 界面中的选项

- **`Period`**：触发器对哪个蓝调时刻做出反应：

  - **Any**：早晨和傍晚的蓝调时刻都包括。这是默认值。
  - **Morning**：仅日出前的蓝调时刻，此时太阳正在升起。
  - **Evening**：仅日落后的蓝调时刻，此时太阳正在下落。
- **`Offset`**：是在蓝调时刻结束之前还是之后触发：

  - **No offset**：恰好在蓝调时刻结束时触发。这是默认值。
  - **Before**：在蓝调时刻结束前您输入的时长触发。
  - **After**：在蓝调时刻结束后您输入的时长触发。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，此触发器写作 `sun.blue_hour_ended`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: sun.blue_hour_ended
```

</details>

这会在早晨或傍晚蓝调时刻结束时触发。若只对早晨或傍晚做出反应，请添加 `period` 选项：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: sun.blue_hour_ended
  options:
    period: evening
```

</details>

若要在蓝调时刻结束前或结束后固定的时间触发，请添加 `offset` 选项。负偏移量在结束前触发，正偏移量在结束后触发：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: sun.blue_hour_ended
  options:
    period: evening
    offset:
      minutes: 10
```

</details>

这会在傍晚蓝调时刻结束 10 分钟后触发。

### YAML 中的选项

- **`period`**（`string`，可选，默认 `any`）：触发器对哪个蓝调时刻做出反应。接受 `any`（早晨和傍晚的蓝调时刻都包括）、`morning`（日出前的蓝调时刻，此时太阳正在升起）或 `evening`（日落后的蓝调时刻，此时太阳正在下落）。
- **`offset`**（`time`，可选，默认 `00:00:00`）：距离蓝调时刻结束多长时间触发。接受以 `hours`、`minutes`、`seconds` 和 `days` 表示的时间段映射。也接受 `HH:MM:SS` 格式的时长字符串。负值（例如 `minutes: -30` 或 `"-00:30:00"`）在蓝调时刻结束前触发。正值在结束后触发。

## 了解更多

- 此触发器不使用目标。它适用于您所配置家庭位置的太阳。
- 蓝调时刻是太阳高度角位于 -6° 到 -4° 之间的时段。在早晨，当太阳升过 -4°（黄金时刻开始）时结束；在傍晚，当太阳下落超过 -6° 时结束。
- 若要对蓝调时刻开始的时刻做出反应，请使用 [Blue hour started](/home-assistant/triggers/sun.blue_hour_started/)。傍晚蓝调时刻结束后，天空会继续变暗，经历后续的暮光阶段才会完全变黑。要检测这些阶段，请使用 [It is evening twilight](/home-assistant/conditions/sun.is_evening_twilight/) 或 [It is night](/home-assistant/conditions/sun.is_night/) 作为条件。
- 蓝调时刻的长度随季节和您的纬度而变化。在极地附近，它可能持续更长时间，或在某些日子不会出现。当它不出现时，触发器当天不会触发。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

此触发器没有可更改的目标实体。要测试它，请等待下一个蓝调时刻，或者在构建自动化的其余部分时，暂时切换到您可以控制的触发器。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：傍晚蓝调时刻结束时关闭窗帘

当傍晚蓝调时刻结束、天空变暗时，关闭客厅窗帘过夜。

- **触发器**：Blue hour ended
  - **Period**：Evening
- **动作**：Close cover
  - **目标**：客厅窗帘

<details>
<summary>蓝调时刻后关闭窗帘的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Close blinds after evening blue hour"
  triggers:
    - trigger: sun.blue_hour_ended
      options:
        period: evening
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.living_room_blinds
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



- [蓝光时刻开始](/home-assistant/triggers/sun.blue_hour_started/)：在早晨、傍晚或两者之一的蓝光时刻开始时触发。




- [黄金时刻结束](/home-assistant/triggers/sun.golden_hour_ended/)：在早晨、傍晚或两者之一的黄金时刻结束时触发。




- [黄昏](/home-assistant/triggers/sun.dusk/)：在黄昏时触发，即民用、航海或天文暮色结束的时刻。

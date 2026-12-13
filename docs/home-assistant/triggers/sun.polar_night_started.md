---
title: 极夜开始
trigger: sun.polar_night_started
domain: sun
description: 在极夜期开始、太阳不再升起时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - sun.polar_night_ended
  - sun.midnight_sun_started
  - sun.sunrise
search: false
---

# 极夜开始

**极夜开始**触发器在极夜期开始时触发。极夜是高纬度地区一年中太阳连续 24 小时低于地平线、不再升起的那段时间。Home Assistant 会根据你的[家庭位置](/home-assistant/docs/configuration/basic/)进行计算。

可以用它为接下来的这段时间切换到深冬季节的设置。例如，在白天开启日光灯例程，或者给自己发送一条提醒，告知太阳将有一段时间不会升起。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个已有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**极夜开始**。
5. 可选：设置偏移量，以便在极夜开始之前或之后触发：
   - 在**偏移量**下，选择**之前**或**之后**。
   - 在**时长**下，输入距离极夜开始多久触发，例如 1 天。
6. 选择**保存**。

### 界面中的选项

- **`Offset`**：是在极夜开始之前还是之后触发：

  - **无偏移量**：在极夜开始时准确触发。这是默认值。
  - **之前**：在极夜开始前你输入的时长时触发。
  - **之后**：在极夜开始后你输入的时长时触发。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，此触发器写作 `sun.polar_night_started`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: sun.polar_night_started
```

</details>

这会在极夜期开始时触发。若要在开始前或开始后固定的时间触发，请添加 `offset` 选项。负值在之前触发，正值在之后触发：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: sun.polar_night_started
  options:
    offset:
      days: -1
```

</details>

这会在极夜开始前一天触发。

### YAML 中的选项

- **`offset`**（`time`，可选，默认 `00:00:00`）：距离极夜开始多长时间触发。接受以 `hours`、`minutes`、`seconds` 和 `days` 表示的时间段映射。也接受 `HH:MM:SS` 格式的时长字符串。负值（例如 `minutes: -30` 或 `"-00:30:00"`）在极夜开始之前触发，正值在之后触发。

## 了解更多

- 此触发器不使用目标。它适用于你配置的家庭位置处的太阳。
- 极夜只发生在高纬度地区，大致在极圈以上。在其他地方，此触发器永远不会触发。
- 极夜从太阳在正午的每日最高点首次持续低于地平线时开始。从那时起直到极夜结束，[日出](/home-assistant/triggers/sun.sunrise/)和[日落](/home-assistant/triggers/sun.sunset/)都不会触发，不过正午前后仍可能有一些曙暮光。
- 要在极夜期结束、太阳重新升起时做出反应，请使用[极夜结束](/home-assistant/triggers/sun.polar_night_ended/)。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

此触发器没有可更改的目标实体。由于极夜一年最多发生一次，在构建自动化的其余部分时，可以先临时切换到一个你能控制的触发器来进行测试。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：提醒你为黑暗的日子做准备

当极夜期开始时，发送一条通知，以便你为没有日出的这段时间做好准备。

- **触发器**：极夜开始
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>极夜提醒的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when the polar night starts"
  triggers:
    - trigger: sun.polar_night_started
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The polar night has started. The sun will not rise for a while.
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



- [极夜结束](/home-assistant/triggers/sun.polar_night_ended/)：在极夜期结束、太阳重新升起时触发。




- [极昼开始](/home-assistant/triggers/sun.midnight_sun_started/)：在极昼期开始、太阳不再落下时触发。




- [日出](/home-assistant/triggers/sun.sunrise/)：在太阳升起时触发。

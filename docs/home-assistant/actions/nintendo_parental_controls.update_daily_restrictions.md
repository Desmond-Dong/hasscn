---
title: 更新每日限制
action: nintendo_parental_controls.update_daily_restrictions
domain: nintendo_parental_controls
description: 更新所选 Nintendo Switch 上一周中特定日期的限制。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 更新每日限制

**更新每日限制**动作会更新指定设备上一周中特定日期的游戏时间和就寝限制。

## 前提条件

- 您已使用管理员账户登录。只有管理员才能运行此动作。
- 设备的限制模式已设置为**每天不同**。只有在此模式下才能更新每日限制。

:::important
调用此动作会覆盖指定日期现有的每日配置：

- 任何省略的限制设置（`max_play_time` 或 `bedtime_start`/`bedtime_end`）在该日期将被禁用。例如，要调整 `max_play_time` 同时保留现有的就寝时间安排，您必须在同一次调用中同时提供 `bedtime_start` 和 `bedtime_end`。
- 要禁用特定日期的所有限制，只需提供 `device_id` 和 `day_of_week`。
:::

此动作不支持目标。在用户界面中，系统不会提示您选择区域、实体或标签。而是通过**设备**选项选择要更新限制的 Nintendo Switch。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中更新每日限制：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Nintendo Switch parental controls: Update daily restrictions**。
6. 选择**设备**，选择**星期几**，并根据需要配置游戏时间或就寝限制。
7. 选择**保存**。

### 用户界面中的选项

- **`Device`**：要更新每日限制的 Nintendo Switch。
- **`Day of the week`**：要更新限制的星期几（`monday`、`tuesday`、`wednesday`、`thursday`、`friday`、`saturday` 或 `sunday`）。
- **`Max playtime`**：此日期允许的最大游戏时间（分钟）（介于 0 和 360 之间）。省略则禁用此日期的游戏时间限制。
- **`Bedtime start`**：就寝限制开始的时间（必须介于 16:00 和 23:00 之间，或 00:00）。必须同时提供就寝开始和就寝结束时间才能启用就寝限制。
- **`Bedtime end`**：允许开始游戏的时间（必须介于 05:00 和 09:00 之间）。必须同时提供就寝开始和就寝结束时间才能启用就寝限制。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `nintendo_parental_controls.update_daily_restrictions`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: nintendo_parental_controls.update_daily_restrictions
  data:
    device_id: 1b4a46c6d0f3406c80d275f5b0c6483b
    day_of_week: "friday"
    max_play_time: 120
    bedtime_start: "21:00:00"
    bedtime_end: "07:00:00"
```

</details>

这会更新所选 Nintendo Switch 上周五的限制。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要更新每日限制的设备的 ID。
- **`day_of_week`**（`string`，必需）：要更新限制的星期几（`monday`、`tuesday`、`wednesday`、`thursday`、`friday`、`saturday` 或 `sunday`）。
- **`max_play_time`**（`integer`，可选）：此日期允许的最大游戏时间（分钟）（介于 0 和 360 之间）。省略则禁用此日期的游戏时间限制。
- **`bedtime_start`**（`time`，可选）：就寝限制开始的时间（必须介于 16:00 和 23:00 之间，或 00:00）。必须同时提供 `bedtime_start` 和 `bedtime_end` 才能启用就寝限制。
- **`bedtime_end`**（`time`，可选）：允许开始游戏的时间（必须介于 05:00 和 09:00 之间）。必须同时提供 `bedtime_start` 和 `bedtime_end` 才能启用就寝限制。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：调整周末的游戏时间和就寝时间

此自动化在周五更新每日限制，以允许周末有更多游戏时间和更晚的就寝时间。

- 触发器：周五早上 06:00
- 动作：更新 Nintendo Switch 上的每日限制
  - 设备：孩子的 Nintendo Switch
  - 星期几：`saturday`
  - 最大游戏时间：`180`
  - 就寝开始：`22:00:00`
  - 就寝结束：`08:00:00`
- 动作：更新 Nintendo Switch 上的每日限制
  - 设备：孩子的 Nintendo Switch
  - 星期几：`sunday`
  - 最大游戏时间：`180`
  - 就寝开始：`22:00:00`
  - 就寝结束：`08:00:00`

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Set weekend playtime on Friday"
  triggers:
    - trigger: time
      at: "06:00:00"
  conditions:
    - condition: time
      weekday:
        - fri
  actions:
    - action: nintendo_parental_controls.update_daily_restrictions
      data:
        device_id: 1b4a46c6d0f3406c80d275f5b0c6483b
        day_of_week: "saturday"
        max_play_time: 180
        bedtime_start: "22:00:00"
        bedtime_end: "08:00:00"
    - action: nintendo_parental_controls.update_daily_restrictions
      data:
        device_id: 1b4a46c6d0f3406c80d275f5b0c6483b
        day_of_week: "sunday"
        max_play_time: 180
        bedtime_start: "22:00:00"
        bedtime_end: "08:00:00"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

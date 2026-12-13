---
title: 获取日历事件
action: calendar.get_events
domain: calendar
response: required
description: 获取日历在某个日期范围内的事件。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - calendar.create_event
search: false
---

# 获取日历事件

使用此动作获取一个或多个日历在某个日期范围内的事件，例如读取您的日程安排或将其发送到通知中。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取日历事件：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要读取的日历。
6. 在该目标显示的动作中，选择 **Get calendar events**。
7. 使用 **Start time** 以及 **End time** 或 **Duration** 来设置时间范围。
8. 选择 **Save**。

### UI 中的选项

- **`Start time`**（可选）：返回此时间之后的事件。未设置时，默认为当前时间。
- **`End time`**（可选）：返回此时间之前的事件。结束时间是排他的，不能与持续时间一起使用。
- **`Duration`**（可选）：返回从开始时间起此持续时间内的事件。不能与结束时间一起使用。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `calendar.get_events`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: calendar.get_events
  target:
    entity_id:
      - calendar.school
      - calendar.work
  data:
    duration:
      hours: 24
  response_variable: agenda
```

</details>

这将返回 `calendar.school` 和 `calendar.work` 在接下来 24 小时内的事件。

### YAML 中的选项

- **`start_date_time`**（`string`，可选）：返回此时间之后的事件，例如 2024-03-10 20:00:00。未设置时，默认为当前时间。
- **`end_date_time`**（`string`，可选）：返回此时间之前的事件（排他的），例如 2024-03-10 23:00:00。不能与持续时间一起使用。
- **`duration`**（`map`，可选）：返回从开始时间起此持续时间内的事件，例如 hours: 24。不能与结束时间一起使用。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 calendar 实体 运行动作。

- **实体**：一个特定的 calendar 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 calendar 实体。
- **区域**：某个房间或区域中的所有 calendar 实体。
- **楼层**：某个楼层上的所有 calendar 实体。
- **标签**：共享某个标签的所有 calendar 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 calendar 实体。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

此动作返回您所针对的每个日历的匹配事件。响应以日历为键，包含一个 `events` 列表。每个事件包含以下字段：

- `summary`：事件的标题。
- `description`：事件的详细描述（如果有的话）。
- `start`：事件开始的日期或日期和时间。
- `end`：事件结束的日期或日期和时间。结束时间是排他的。
- `location`：事件的位置（如果有的话）。

响应的简化示例如下：

```yaml
calendar.school:
  events:
    - summary: "Parents evening"
      start: "2024-03-10 19:00:00"
      end: "2024-03-10 20:00:00"
      location: "Main hall"
calendar.work:
  events:
    - summary: "Team standup"
      start: "2024-03-10 09:00:00"
      end: "2024-03-10 09:15:00"
```

## 注意事项

- 使用开始时间以及结束时间或持续时间来设置时间范围，但结束时间和持续时间不能同时使用。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [创建日历事件](/home-assistant/actions/calendar.create_event/)：向日历中添加一个新事件。

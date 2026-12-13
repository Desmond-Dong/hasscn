---
title: 获取日程
action: schedule.get_schedule
domain: schedule
response: required
description: 检索一个或多个日程的已配置时间段。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - schedule.reload
search: false
---

# 获取日程

使用此动作读取一个或多个日程的已配置时间段，例如在通知中包含今天的日程。您可以在一次调用中读取多个日程。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取日程：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要读取的日程。
6. 在该目标显示的动作中，在 **日程** 下，选择 **获取日程**。
7. 选择 **保存**。

### UI 中的选项

此动作除了目标之外没有其他选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作引用为 `schedule.get_schedule`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: schedule.get_schedule
  target:
    entity_id:
      - schedule.vacuum_robot
      - schedule.air_purifier
  response_variable: schedules
```

</details>

这将返回 `schedule.vacuum_robot` 和 `schedule.air_purifier` 的已配置时间段。

### YAML 中的选项

此动作除了目标之外没有其他 YAML 选项。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 schedule 实体 运行动作。

- **实体**：一个特定的 schedule 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 schedule 实体。
- **区域**：某个房间或区域中的所有 schedule 实体。
- **楼层**：某个楼层上的所有 schedule 实体。
- **标签**：共享某个标签的所有 schedule 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 schedule 实体。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应包含您所针对的每个日程实体的一个字段。每个日程有七个字段，对应一周中的每一天（小写），包含已配置时间段的列表。没有任何时间段的日子将返回为空列表。每个时间段都有一个 `from` 和一个 `to` 时间。

响应的简化示例如下：

```yaml
schedule.vacuum_robot:
  monday:
    - from: "09:00:00"
      to: "15:00:00"
  tuesday: []
  wednesday: []
  thursday:
    - from: "09:00:00"
      to: "15:00:00"
  friday: []
  saturday: []
  sunday: []
schedule.air_purifier:
  monday:
    - from: "09:00:00"
      to: "18:00:00"
  tuesday: []
  wednesday: []
  thursday:
    - from: "09:00:00"
      to: "18:00:00"
  friday: []
  saturday:
    - from: "10:30:00"
      to: "12:00:00"
    - from: "14:00:00"
      to: "19:00:00"
  sunday: []
```

然后您可以在后续步骤中使用此响应数据，例如在通知中发送今天的时间段：

```yaml
action: notify.nina
data:
  title: "Today's schedules"
  message: |-
    Your vacuum robot will run today:
    {% raw %}
    {% set today = now().strftime('%A').lower() %}
    {% for event in schedules['schedule.vacuum_robot'][today] %}
    - from {{ event.from }} until {{ event.to }}
    {% endfor %}
    {% endraw %}
```

## 了解更多

- 每一天都以其小写英文名称作为键，例如 `monday`，与您的界面语言无关。
- 没有已配置时间段的日子将返回为空列表。
- [响应数据](/home-assistant/actions/schedule.get_schedule/#response-data)使用与日程的 YAML 配置相同的格式。您可以用它从现有日程创建新日程。具体步骤请参见[复制日程](/home-assistant/integrations/schedule/#copying-a-schedule)。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：列出供暖日程的时间块

此自动化使用[按钮辅助元素](/home-assistant/integrations/input_button/)来启动复制，并创建一个包含时间块的持久通知。

- **触发器**：状态改变
  - **实体**：复制供暖日程按钮
- **动作**：日程：获取日程
  - **目标**：供暖日程
  - **响应变量**：`schedules`
- **动作**：持久通知：创建持久通知
  - **标题**：您的供暖日程的时间块
  - **消息**：（列出每天时间块的模板）

<details>
<summary>列出日程时间块的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "List the time blocks of the heating schedule"
  triggers:
    - trigger: state
      entity_id: input_button.copy_heating_schedule
  actions:
    - action: schedule.get_schedule
      target:
        entity_id: schedule.heating
      response_variable: schedules
    - action: persistent_notification.create
      data:
        title: "Time blocks of your heating schedule"
        message: |
          Use these time blocks to create your new schedule.
          {% for day, blocks in schedules['schedule.heating'].items() %}
          {%- set ns = namespace(times=[]) %}
          {%- for block in blocks %}
          {%- set start = block['from'] | string %}
          {%- set end = block['to'] | string %}
          {%- set end = '24:00:00' if end == '23:59:59.999999' else end %}
          {%- set time = start ~ ' to ' ~ end %}
          {%- if block.get('data') %}
          {%- set time = time ~ ' (`' ~ block['data'] | to_json ~ '`)' %}
          {%- endif %}
          {%- set ns.times = ns.times + [time] %}
          {%- endfor %}
          {%- set summary = ns.times | join(', ') or 'no time blocks' -%}
          - **{{ day | capitalize }}**: {{ summary }}
          {% endfor %}
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [重新加载日程](/home-assistant/actions/schedule.reload/)：从您的 YAML 配置中重新加载日程。

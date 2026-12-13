---
title: 创建任务
action: todoist.new_task
domain: todoist
description: 创建一个新的 Todoist 任务并将其添加到项目中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 创建任务

使用此动作创建一个新的 Todoist 任务。除了基本的待办事项动作之外，此动作还让您对任务有更多控制，可以设置项目、分区、标签、指派人、优先级、截止日期和提醒。

这在自动化中非常实用，例如在垃圾收集日的前一天晚上添加一个带有截止日期的“倒垃圾”任务，这样它会自动显示在 Todoist 中。

当您将项目和标签留空时，任务会进入您的**收件箱**项目。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本创建新任务：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当…时**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**那么执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Todoist: Create task**。
6. 输入任务的**内容**，并可选择设置其他任何字段。
7. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Content`**（必需）：任务的名称。
- **`Description`**（可选）：任务的描述。
- **`Project`**（可选）：此任务应所属项目的名称。
- **`Section`**（可选）：项目中要添加此任务的分区的名称。
- **`Labels`**（可选）：要应用于此任务的任何标签，以逗号分隔。
- **`Assignee`**（可选）：共享项目中要指派此任务的成员的用户名。
- **`Priority`**（可选）：此任务的优先级，从 1（普通）到 4（紧急）。
- **`Due date string`**（可选）：此任务的截止时间，以自然语言表示。
- **`Due date language`**（可选）：截止日期字符串的语言。
- **`Due date`**（可选）：此任务的截止时间，格式为 YYYY-MM-DD 或 YYYY-MM-DD HH:MM，使用 UTC 时区。
- **`Reminder date string`**（可选）：应提醒您此任务的时间，以自然语言表示。
- **`Reminder date language`**（可选）：提醒日期字符串的语言。
- **`Reminder date`**（可选）：应提醒您此任务的时间，格式为 YYYY-MM-DD HH:MM，使用 UTC 时区。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `todoist.new_task`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: todoist.new_task
  data:
    content: "Pick up the mail"
    project: "Errands"
    labels: "Homework,School"
    priority: 3
    due_date: "2017-09-12 14:00"
```

</details>

这会在 Errands 项目中创建任务“Pick up the mail”。

### YAML 中的选项

- **`content`**（`string`，必需）：任务的名称。
- **`description`**（`string`，可选）：任务的描述。
- **`project`**（`string`，可选）：此任务应所属项目的名称。默认为您的收件箱项目。
- **`section`**（`string`，可选）：项目中要添加此任务的分区的名称。
- **`labels`**（`string`，可选）：要应用于此任务的任何标签，以逗号分隔。
- **`assignee`**（`string`，可选）：共享项目中要指派此任务的成员的用户名。
- **`priority`**（`integer`，可选）：此任务的优先级，从 1（普通）到 4（紧急）。
- **`due_date_string`**（`string`，可选）：此任务的截止时间，以自然语言表示。与截止日期互斥。
- **`due_date_lang`**（`string`，可选）：截止日期字符串的语言。
- **`due_date`**（`string`，可选）：此任务的截止时间，格式为 YYYY-MM-DD 或 YYYY-MM-DD HH:MM，使用 UTC 时区。与截止日期字符串互斥。
- **`reminder_date_string`**（`string`，可选）：应提醒您此任务的时间，以自然语言表示。与提醒日期互斥。
- **`reminder_date_lang`**（`string`，可选）：提醒日期字符串的语言。
- **`reminder_date`**（`string`，可选）：应提醒您此任务的时间，格式为 YYYY-MM-DD HH:MM，使用 UTC 时区。与提醒日期字符串互斥。

## 了解更多

- 对于日常任务，您也可以使用[待办事项](/home-assistant/integrations/todo/)集成中的动作来创建、更新和删除待办事项。
- 截止日期字符串和截止日期互斥，请使用其中之一。
- 提醒日期字符串和提醒日期互斥，请使用其中之一。
- 当您将项目留空时，任务会进入您的**收件箱**项目。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：添加垃圾收集提醒

在垃圾收集日的前一天晚上，添加一个带有截止日期的 Todoist 任务，这样它会显示在您的列表中。

- **触发器**：时间
  - **时间**：`18:00`
- **条件**：时间
  - **星期几**：星期二
- **动作**：Todoist: Create task

<details>
<summary>垃圾收集提醒的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Add bin collection task"
  triggers:
    - trigger: time
      at: "18:00:00"
  conditions:
    - condition: time
      weekday:
        - tue
  actions:
    - action: todoist.new_task
      data:
        content: "Take out the bins"
        due_date_string: "tomorrow at 7am"
        due_date_lang: "en"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

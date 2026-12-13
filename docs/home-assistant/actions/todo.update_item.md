---
title: 更新待办事项列表项
action: todo.update_item
domain: todo
description: 更新待办事项列表上的现有项。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - todo.get_items
  - todo.add_item
  - todo.remove_item
search: false
---

# 更新待办事项列表项

使用此动作更新待办事项列表上的现有项，例如重命名、标记为已完成，或更改截止日期。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中更新待办事项列表项：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择包含要更新项的待办事项列表。
6. 在该目标显示的动作中，选择 **Update to-do list item**。
7. 设置该项的 **Item name or UID**，以及您想要更改的值。
8. 选择 **Save**。

### 用户界面中的选项

- **`Item name or UID`**：要更新的项的名称。如果有同名项，请改用该项的 UID。您可以通过[获取待办事项列表项](/home-assistant/actions/todo.get_items/)动作找到 UID。
- **`Rename item`**（可选）：该项的新名称。
- **`Set status`**（可选）：该项的新状态，可以是未完成或已完成。
- **`Due date`**（可选）：该项预计完成的日期。仅适用于支持截止日期的待办事项列表。
- **`Due date and time`**（可选）：该项预计完成的日期和时间。仅适用于支持截止日期和时间的待办事项列表。
- **`Description`**（可选）：比名称更详细的项描述。仅适用于支持描述的待办事项列表。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `todo.update_item`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: todo.update_item
  target:
    entity_id: todo.personal_tasks
  data:
    item: "Submit income tax return"
    status: completed
```

</details>

这会将 `todo.personal_tasks` 上名为 Submit income tax return 的项标记为已完成。

### YAML 中的选项

- **`item`**（`string`，必需）：要更新的项的名称。如果有同名项，请改用该项的 UID。您可以通过 `todo.get_items` 动作找到 UID。
- **`rename`**（`string`，可选）：该项的新名称。
- **`status`**（`string`，可选）：该项的新状态，可以是 needs_action 或 completed。
- **`due_date`**（`string`，可选）：该项预计完成的日期，例如 2024-04-10。仅适用于支持截止日期的待办事项列表。
- **`due_datetime`**（`string`，可选）：该项预计完成的日期和时间，例如 2024-04-10 23:00:00。仅适用于支持截止日期和时间的待办事项列表。
- **`description`**（`string`，可选）：比名称更详细的项描述。仅适用于支持描述的待办事项列表。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 todo 实体 运行动作。

- **实体**：一个特定的 todo 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 todo 实体。
- **区域**：某个房间或区域中的所有 todo 实体。
- **楼层**：某个楼层上的所有 todo 实体。
- **标签**：共享某个标签的所有 todo 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 todo 实体。

## 了解更多

- 至少设置一个您想要更改的字段，例如新名称或新状态。
- 您可以设置截止日期或截止日期和时间，但不能同时设置两者。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在一天结束时将每日任务标记为已完成

在一天结束时，将您清单上的循环任务标记为已完成。

- **触发器**：时间：23:00
- **动作**：Update to-do list item
  - **目标**：Daily checklist
  - **Item name or UID**：Check the mailbox
  - **Set status**：completed

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Mark the mailbox task as done at the end of the day"
  triggers:
    - trigger: time
      at: "23:00:00"
  actions:
    - action: todo.update_item
      target:
        entity_id: todo.daily_checklist
      data:
        item: "Check the mailbox"
        status: completed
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



- [获取待办列表项](/home-assistant/actions/todo.get_items/)：获取待办列表中的项目。




- [添加待办列表项](/home-assistant/actions/todo.add_item/)：向待办列表添加一个新项目。




- [移除待办列表项](/home-assistant/actions/todo.remove_item/)：从待办列表中移除一个项目。

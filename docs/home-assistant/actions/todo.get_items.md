---
title: 获取待办列表项
action: todo.get_items
domain: todo
response: required
description: 获取待办列表中的项目。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - todo.add_item
  - todo.update_item
  - todo.remove_item
search: false
---

# 获取待办列表项

使用此动作获取待办列表中的项目，例如将其朗读出来或在通知中发送。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取待办列表项：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要读取的待办列表。
6. 在该目标显示的动作中，选择 **获取待办列表项**。
7. 如果您只想获取具有特定状态的项目，请设置 **状态**。
8. 选择 **保存**。

### 用户界面中的选项

- **`Status`**（可选）：仅返回具有所选状态的待办项目，即未完成或已完成。默认返回未完成的项目。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `todo.get_items`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: todo.get_items
  target:
    entity_id: todo.vacation_preparation
  data:
    status: needs_action
  response_variable: todo_items
```

</details>

这将返回 `todo.vacation_preparation` 中所有尚未完成的待办项目。

### YAML 中的选项

- **`status`**（`string`，可选）：仅返回具有给定状态（`needs_action` 或 `completed`）的待办项目。默认返回 `needs_action` 项目。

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

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

该动作会返回您所定位的每个待办列表的匹配项目。响应以待办列表为键，包含一个 `items` 列表。每个项目包含以下字段：

- `summary`：待办项目的名称。
- `uid`：项目的唯一标识符，可用于在其他动作中引用它。
- `status`：项目是 `completed`（已完成）还是仍处于 `needs_action`（待处理）状态。
- `due`：截止日期或日期时间（如果项目有）。
- `description`：项目的详细描述（如果有）。

响应的简化示例如下：

```yaml
todo.vacation_preparation:
  items:
    - summary: Water the plants
      uid: 01244b28-e604-11ee-a0a4-e45f0197c057
      status: needs_action
    - summary: Turn down the heating
      uid: ae993df4-e604-11ee-a0a4-e45f0197c057
      status: needs_action
```

## 需要了解的信息

- `status` 字段接受单个状态或状态列表。可用状态为 `needs_action` 和 `completed`。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::










## 相关动作

探索相关动作：



- [添加待办列表项](/home-assistant/actions/todo.add_item/)：向待办列表添加一个新项目。




- [更新待办事项列表项](/home-assistant/actions/todo.update_item/)：更新待办事项列表上的现有项。




- [移除待办列表项](/home-assistant/actions/todo.remove_item/)：从待办列表中移除一个项目。

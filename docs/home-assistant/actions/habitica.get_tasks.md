---
title: 获取任务
action: habitica.get_tasks
domain: habitica
response: required
description: 从您的 Habitica 账户中检索任务，支持可选的筛选条件。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 获取任务

使用此操作从您的 Habitica 账户中获取任务。可选的筛选条件可帮助您缩小结果范围，实现更精确的检索。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中获取任务：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Habitica: 获取任务**。
6. 选择该角色的 **配置条目**。可选地，设置一个或多个筛选条件以缩小结果范围。
7. 选择 **保存**。

此操作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Select character`**（必需）：要从中检索任务的 Habitica 角色。
- **`Task type`**（可选）：按类型筛选任务。可以是 habit、daily、todo 或 reward 中的一项或多项。
- **`Difficulty`**（可选）：按难度筛选任务。可以是 trivial、easy、medium 或 hard 中的一项或多项。
- **`Task name`**（可选）：按名称、任务 ID 或别名选择特定任务。
- **`Tag`**（可选）：筛选具有所选标签中一个或多个标签的任务。
- **`Keyword`**（可选）：按关键词筛选任务，搜索范围包括标题、备注和清单。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此操作引用为 `habitica.get_tasks`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: habitica.get_tasks
  data:
    config_entry: 6b4be47a1fa7c3764f14cf756dc9899d
    type: todo
    priority: hard
  response_variable: tasks
```

</details>

这将获取所有难度为 hard 的待办事项。

### YAML 中的选项

- **`config_entry`**（`string`，必需）：要从中检索任务的 Habitica 角色。
- **`type`**（`[string, list]`，可选）：按类型筛选任务。可以是 habit、daily、todo 或 reward 中的一项或多项。
- **`priority`**（`[string, list]`，可选）：按难度筛选任务。可以是 trivial、easy、medium 或 hard 中的一项或多项。
- **`task`**（`[string, list]`，可选）：按名称、任务 ID 或别名选择特定任务。
- **`tag`**（`[string, list]`，可选）：筛选具有所选标签中一个或多个标签的任务。
- **`keyword`**（`string`，可选）：按关键词筛选任务，搜索范围包括标题、备注和清单。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应变量包含一个 `tasks` 列表。每个条目描述一个 Habitica 任务，包括其标题、备注、类型、优先级、清单以及其他任务详情。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

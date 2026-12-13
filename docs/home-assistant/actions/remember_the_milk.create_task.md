---
title: 创建任务
action: remember_the_milk.my_rtm_username_create_task
domain: remember_the_milk
description: 在 Remember The Milk 中创建或更新任务。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 创建任务

使用此动作在 Remember The Milk 中创建任务。如果您提供了 ID 且该 ID 的任务已存在，则会更新现有任务。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中创建 Remember The Milk 任务：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Remember The Milk: `<your_rtm_username>_create_task`**。
6. 在右上角，选择 **菜单** ([mdi:dots-vertical]) > **在 YAML 中编辑**。
7. 按照[在 YAML 中使用此动作](/home-assistant/actions/remember_the_milk.create_task/#using-this-action-in-yaml)输入此动作的 YAML。
8. 选择 **保存**。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作会在动作名称中使用您的 Remember The Milk 账户名。如果您的用户名是 `my_rtm_username`，则此动作应写为 `remember_the_milk.my_rtm_username_create_task`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: remember_the_milk.my_rtm_username_create_task
  data:
    name: "Water the plants ^today #home"
    id: water_plants
```

</details>

这将创建或更新 ID 为 `water_plants` 的任务。

### YAML 中的选项

- **`name`**（`string`，必需）：The name of the task to create. You can use [Remember The Milk smart syntax](https://www.rememberthemilk.com/help/answer/basics-smartadd-howdoiuse) when creating a new task.
- **`id`**（`string`，可选）：An identifier for the task. If a task with this ID already exists, the action updates the task instead of creating a new one.

此动作不支持目标。

## 了解更多

- 将 YAML 示例中的 `my_rtm_username` 替换为您为 Remember The Milk 配置的用户名。
- 如果未设置 ID，则每次运行动作都会创建一个新任务。
- 更新任务时不支持智能语法。如果 ID 已存在，智能语法命令将被忽略，并成为任务名称中的普通文本。
- 稍后可使用相同 ID 配合[完成任务](/home-assistant/actions/remember_the_milk.complete_task/)来完成该任务。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

---
title: 生成数据
action: ai_task.generate_data
domain: ai_task
response: required
description: 使用 AI 运行一项生成数据的任务，例如文本或结构化输出。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - ai_task.evaluate
  - ai_task.generate_image
search: false
---

# 生成数据

**生成数据** 动作使用 AI 运行一项生成数据的任务，并将结果作为响应数据返回。你提供一组指令，AI 任务实体会生成自由文本或结构化数据，你可以在其他地方使用它们，例如在模板传感器或通知中。

此动作不支持目标。相反，你描述任务，并可选择在哪个 AI 任务实体上运行它。当你省略实体时，将使用首选 AI 任务实体。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本生成数据：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们在其他对象调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **生成数据**。
6. 输入 **任务名称** 和 **指令**，并设置你需要的任何选项。
7. 在 **响应变量** 字段中，输入一个名称来存储结果，例如 `generated_text`。
8. 选择 **保存**。

### UI 中的选项

- **`Task name`**（必需）：用于标识任务类型的名称，例如“家庭摘要”或“警报通知”。
- **`Instructions`**（必需）：AI 在生成数据时要遵循的具体指令。
- **`Entity ID`**（可选）：用于运行该任务的 AI 任务实体。留空时，将使用首选 AI 任务实体。
- **`Structured output`**（可选）：设置后，AI 会返回包含你所定义字段的结构化数据。每个字段可以包含描述、选择器以及可选的必需属性。
- **`Attachments`**（可选）：用于多模态 AI 分析的要附加的文件列表，例如摄像头快照。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `ai_task.generate_data`。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: ai_task.generate_data
  data:
    task_name: "garage door left open comment"
    instructions: "Generate a funny notification that the garage door was left open"
  response_variable: generated_text
```

</details>

这会生成文本并将其存储在 `generated_text` 响应变量中。

### YAML 中的选项

- **`task_name`**（`string`，必需）：用于标识任务类型的名称，例如“家庭摘要”或“警报通知”。
- **`instructions`**（`string`，必需）：AI 在生成数据时要遵循的具体指令。
- **`entity_id`**（`string`，可选）：用于运行该任务的 AI 任务实体。留空时，将使用首选 AI 任务实体。
- **`structure`**（`map`，可选）：设置后，AI 会返回包含你所定义字段的结构化数据。结构是一个映射， 其中键是字段名称，值包含 `description`、`selector` 以及可选的 `required` 属性。
- **`attachments`**（`list`，可选）：用于多模态 AI 分析的要附加的文件列表。每个附加项都是 [媒体选择器](/home-assistant/docs/blueprint/selectors/#media-selector)的输出。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应数据是一个包含以下字段的映射：

- `data`：生成的数据。这是自由文本，或者当你设置了 `structure` 选项时的结构化数据。
- `conversation_id`：用于该任务的对话的 ID。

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



- [评估](/home-assistant/actions/ai_task.evaluate/)：使用 AI 评估关于所提供文本、结构化数据或附件的问题。




- [生成图像](/home-assistant/actions/ai_task.generate_image/)：使用 AI 根据一组指令生成图像。

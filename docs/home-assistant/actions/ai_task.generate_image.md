---
title: 生成图像
action: ai_task.generate_image
domain: ai_task
response: required
description: 使用 AI 根据一组指令生成图像。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - ai_task.generate_data
  - ai_task.clear_images
search: false
---

# 生成图像

**生成图像**动作使用 AI 根据一组指令生成图像，并将结果信息作为响应数据返回。生成的图像还会保存到第一个媒体目录中，因此您可以通过[媒体源（Media source）](/home-assistant/integrations/media_source/)集成浏览它。

此动作不支持目标。您只需描述图像，并可选择在哪个 AI 任务实体（entity）上运行。如果不指定实体，则使用首选的 AI 任务实体。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中生成图像：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择**生成图像**。
6. 输入**任务名称**和**指令**，并根据需要设置选项。
7. 在**响应变量**字段中，输入一个名称来存储结果，例如 `generated_image`。
8. 选择**保存**。

### UI 中的选项

- **`Task name`**（必需）：用于标识任务类型的名称，例如“平面图”或“天气可视化”。
- **`Instructions`**（必需）：说明要生成图像的具体指令。
- **`Entity ID`**（必需）：用于生成图像的 AI 任务实体。此实体必须支持图像生成。
- **`Attachments`**（可选）：供 AI 作为参考使用的附件文件列表。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `ai_task.generate_image`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: ai_task.generate_image
  data:
    task_name: "weather visualization"
    instructions: "New York when the weather is sunny"
  response_variable: generated_image
```

</details>

这会生成图像并将结果存储在 `generated_image` 响应变量中。

### YAML 中的选项

- **`task_name`**（`string`，必需）：用于标识任务类型的名称，例如“平面图”或“天气可视化”。
- **`instructions`**（`string`，必需）：说明要生成图像的具体指令。
- **`entity_id`**（`string`，可选）：用于运行任务的 AI 任务实体。未提供时，将使用首选的 AI 任务实体。
- **`attachments`**（`list`，可选）：供 AI 作为参考使用的附件文件列表。每个附件都是 [媒体选择器（Media selector）](/home-assistant/docs/blueprint/selectors/#media-selector)的输出。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应数据是一个包含以下字段的映射：

- `media_source_id`：生成图像的[媒体源（Media source）](/home-assistant/integrations/media_source/)内容 ID。
- `url`：生成图像的 URL，不包含主机部分。该 URL 仅在一小时内有效。
- `revised_prompt`：图像模型实际使用的提示词。某些模型会重写指令以添加更多细节或上下文。
- `model`：用于生成图像的图像模型。
- `mime_type`：图像的 MIME 类型。
- `width`：图像宽度。
- `height`：图像高度。
- `conversation_id`：用于该任务的对话 ID。

## 温馨提示

图像保存在第一个媒体目录中，可以通过[媒体源（Media source）](/home-assistant/integrations/media_source/)集成浏览。文件使用 `{date}_{time}_{sanitized_task_name}.{ext}` 格式命名，例如 `2025-01-19_123456_home-security-camera.png`。

Home Assistant 不会自行删除这些图像。要移除旧图像，请使用[清除图像](/home-assistant/actions/ai_task.clear_images/)动作。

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



- [生成数据](/home-assistant/actions/ai_task.generate_data/)：使用 AI 运行一项生成数据的任务，例如文本或结构化输出。




- [清除图像](/home-assistant/actions/ai_task.clear_images/)：删除由 AI 任务生成的图像。

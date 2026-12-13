---
title: 清除图像
action: ai_task.clear_images
domain: ai_task
description: 删除由 AI 任务生成的图像。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - ai_task.generate_image
search: false
---

# 清除图像

**清除图像** 动作会删除 [生成图像](/home-assistant/actions/ai_task.generate_image/) 动作保存在媒体目录中的图像。Home Assistant 从不自行删除这些图像，因此它们会持续占用磁盘空间。使用此动作可删除全部图像，或仅删除早于指定天数的图像。

此动作只能由管理员使用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中清除图像：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开已有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分中，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **AI 任务：清除图像**。
6. 可选：将 **早于** 设置为要保留的天数。
7. 选择 **保存**。

### UI 中的选项

- **`Older than`**（可选）：仅删除早于指定天数的图像，范围为 1 到 3650 天。例如，值为 30 会保留过去 30 天内生成的图像。如果省略，则删除所有生成的图像。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作引用为 `ai_task.clear_images`。此示例删除早于 30 天的图像：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: ai_task.clear_images
  data:
    days: 30
```

</details>

### YAML 中的选项

- **`days`**（`integer`，可选）：仅删除早于指定天数的图像，范围为 1 到 3650 天。例如，值为 30 会保留过去 30 天内生成的图像。如果省略，则删除所有生成的图像。

## 须知

- 图像的年龄从生成时开始计算。查看图像不会使其变新。
- AI 任务图像文件夹（媒体目录中的 `ai_task/image`）中的每个文件都会被删除，因此不要在那里存放你自己的文件。媒体目录中的其他文件不会受影响。
- 为了让文件夹保持较小，可从自动化中调用此动作并传入 `days`，例如每周一次。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [生成图像](/home-assistant/actions/ai_task.generate_image/)：使用 AI 根据一组指令生成图像。

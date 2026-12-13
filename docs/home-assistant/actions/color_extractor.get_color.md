---
title: 获取主色调
action: color_extractor.get_color
domain: color_extractor
response: required
description: 返回通过 URL 或文件路径提供的图像中的主色调 RGB 颜色。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - color_extractor.turn_on
search: false
---

# 获取主色调

**ColorExtractor: Get predominant color** 动作从图像中提取主色调，并将其作为响应数据返回。与 [Turn on](/home-assistant/actions/color_extractor.turn_on/) 不同，此动作不会改变任何灯光。它只报告颜色，因此您可以随意使用结果，例如设置另一盏灯、存储它，或驱动另一个动作。

要在后续步骤中使用返回的颜色，请将其存储在响应变量中。此动作不针对实体（entity）。相反，您需要以 Web URL 或运行 Home Assistant 的系统上的文件路径的形式提供图像。

## 前提条件

在使用此动作之前，请确保将所有外部 URL 添加到 [`allowlist_external_urls`](/home-assistant/integrations/homeassistant/#allowlist_external_urls)，并将所有本地文件路径添加到 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。否则，动作将无法访问图像并返回错误。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化（automation）或脚本（script）中获取主色调：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **ColorExtractor: Get predominant color**。
6. 输入 **Image URL** 或 **Image path**。
7. 选择 **Save**。

### UI 中的选项

- **`Image URL`**（可选）：要从中提取颜色的图像的 URL。该 URL 必须在 `allowlist_external_urls` 中被允许。不能与图像路径同时使用。
- **`Image path`**（可选）：要从中提取颜色的图像的完整系统路径。该路径必须在 `allowlist_external_dirs` 中被允许。不能与图像 URL 同时使用。

请提供图像 URL 或图像路径之一。在同一次动作调用中不能同时使用两者。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `color_extractor.get_color`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: color_extractor.get_color
  data:
    color_extract_url: "https://www.example.com/images/logo.png"
  response_variable: extracted_color
```

</details>

这将提取主色调并将其存储在 `extracted_color` 响应变量中。

### YAML 中的选项

- **`color_extract_url`**（`string`，可选）：要从中提取颜色的图像的 URL。该 URL 必须在 `allowlist_external_urls` 中被允许。不能与 `color_extract_path` 同时使用。
- **`color_extract_path`**（`string`，可选）：要从中提取颜色的图像的完整系统路径。该路径 必须在 `allowlist_external_dirs` 中被允许。不能与 `color_extract_url` 同时使用。

请提供 `color_extract_url` 或 `color_extract_path` 之一。这两个选项互斥，不能同时使用。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应数据是一个包含单个 `color` 字段的映射。它以三个 RGB 值的列表形式保存主色调，每个值范围为 0 到 255，例如 `[255, 128, 0]`。

## 注意事项

- 请确保将所有外部 URL 添加到 [`allowlist_external_urls`](/home-assistant/integrations/homeassistant/#allowlist_external_urls)，并将所有本地文件路径添加到 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。否则，动作将无法访问图像并返回错误。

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



- [打开](/home-assistant/actions/color_extractor.turn_on/)：将灯光设置为从 URL 或文件路径提供的图像中提取的主色调。

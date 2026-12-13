---
title: 导入菜谱
action: mealie.import_recipe
domain: mealie
response: optional
description: 从 URL 将菜谱导入 Mealie。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - mealie.get_recipe
  - mealie.get_recipes
search: false
---

# 导入菜谱

使用此动作（action）从 URL 将菜谱导入 Mealie。

它返回的数据是已导入的菜谱。

此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化（automation）或脚本（script）中导入菜谱：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Mealie: Import recipe**。
6. 选择您要使用的 **Mealie instance**，并设置菜谱的 URL。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `imported_recipe`。
8. 选择 **Save**。

此动作不支持目标（target）。在用户界面中，系统不会提示您选择区域（area）、设备（device）、实体（entity）或标签（label），而是让您选择 Mealie 实例。

### 用户界面中的选项

- **`Mealie instance`**：要将菜谱导入到的 Mealie 实例。
- **`URL to the recipe`**：要导入的菜谱的 URL。
- **`Include tags`**（可选）：将网站上的标签与菜谱一起包含进来。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `mealie.import_recipe`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: mealie.import_recipe
  data:
    config_entry_id: YOUR_MEALIE_CONFIG_ENTRY_ID
    url: "https://example.com/recipes/roasted-tomato-soup"
```

</details>

这会将给定 URL 的菜谱导入到 Mealie 中。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要将菜谱导入到的 Mealie 配置条目的 ID。
- **`url`**（`string`，必需）：要导入的菜谱的 URL。
- **`include_tags`**（`boolean`，可选，默认 `false`）：将网站上的标签与菜谱一起包含进来。

## 响应数据

此动作可以返回数据。响应变量是可选的。如果设置了它，可以在同一自动化或脚本的后续步骤中使用这些数据。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应中包含已导入的菜谱。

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



- [获取食谱](/home-assistant/actions/mealie.get_recipe/)：通过 ID 或 slug 获取 Mealie 食谱。




- [获取食谱](/home-assistant/actions/mealie.get_recipes/)：在 Mealie 中搜索与您的搜索词匹配的食谱。

---
title: 获取食谱
action: mealie.get_recipe
domain: mealie
response: required
description: 通过 ID 或 slug 获取 Mealie 食谱。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - mealie.get_recipes
  - mealie.import_recipe
  - mealie.get_mealplan
  - mealie.add_ingredient
search: false
---

# 获取食谱

使用此动作通过 ID 或 slug 从 Mealie 获取食谱。响应中包含该食谱的完整详情和步骤。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取食谱：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Mealie: 获取食谱**。
6. 选择要使用的 **Mealie 实例**，并设置食谱的 ID 或 slug。
7. 在 **响应变量** 字段中，输入一个用于存储数据的名称，例如 `recipe`。
8. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签，而是由您选择 Mealie 实例。

### 用户界面中的选项

- **`Mealie instance`**：要从中获取食谱的 Mealie 实例。
- **`Recipe ID or slug`**：要获取的食谱的 ID 或 slug。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `mealie.get_recipe`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: mealie.get_recipe
  data:
    config_entry_id: YOUR_MEALIE_CONFIG_ENTRY_ID
    recipe_id: roasted-tomato-soup
  response_variable: recipe
```

</details>

这会获取 slug 为 `roasted-tomato-soup` 的食谱，并将其存储在 `recipe` 响应变量中。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要从中获取食谱的 Mealie 配置条目的 ID。
- **`recipe_id`**（`string`，必需）：要获取的食谱的 ID 或 slug。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

此动作返回所请求食谱的完整详情和步骤。

## 其他须知

- 要查找食谱的 ID 或 slug，请使用 [`mealie.get_recipes`](/home-assistant/actions/mealie.get_recipes/) 动作。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::













## 相关动作

探索相关动作：



- [获取食谱](/home-assistant/actions/mealie.get_recipes/)：在 Mealie 中搜索与您的搜索词匹配的食谱。




- [导入菜谱](/home-assistant/actions/mealie.import_recipe/)：从 URL 将菜谱导入 Mealie。




- [获取膳食计划](/home-assistant/actions/mealie.get_mealplan/)：获取 Mealie 指定日期范围内的膳食计划。




- [添加食材](/home-assistant/actions/mealie.add_ingredient/)：向 Mealie 添加一种食材。

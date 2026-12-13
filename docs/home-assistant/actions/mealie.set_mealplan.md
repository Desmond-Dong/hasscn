---
title: 设置膳食计划
action: mealie.set_mealplan
domain: mealie
response: optional
description: 在 Mealie 中为特定日期计划一个食谱或膳食备注。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - mealie.set_random_mealplan
  - mealie.get_mealplan
  - mealie.delete_mealplan
  - mealie.update_mealplan
  - mealie.get_recipes
search: false
---

# 设置膳食计划

使用此操作在 Mealie 中为特定日期计划一餐。您可以计划一个食谱或一条膳食备注。

它返回的数据是已创建的膳食计划。

此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置膳食计划：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Mealie: 设置膳食计划**。
6. 选择您要使用的 **Mealie 实例**，并填写您需要的选项。
7. 选择 **保存**。

此操作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签，而是由您选择 Mealie 实例。

### 用户界面中的选项

- **`Mealie instance`**：用于计划膳食的 Mealie 实例。
- **`Date`**：计划膳食的日期。
- **`Entry type`**：膳食类型。可以是早餐、午餐、晚餐、配菜、甜点、零食或饮品之一。
- **`Recipe ID`**（可选）：要计划的食谱的 ID 或 slug。请提供食谱或膳食备注之一。
- **`Meal note title`**（可选）：膳食备注的标题。请提供食谱或膳食备注之一。
- **`Note text`**（可选）：膳食备注的描述。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此操作写作 `mealie.set_mealplan`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: mealie.set_mealplan
  data:
    config_entry_id: YOUR_MEALIE_CONFIG_ENTRY_ID
    date: "2025-06-01"
    entry_type: dinner
    recipe_id: roasted-tomato-soup
```

</details>

这会在给定日期的晚餐计划 `roasted-tomato-soup` 食谱。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：用于计划膳食的 Mealie 配置条目的 ID。
- **`date`**（`string`，必需）：计划膳食的日期。
- **`entry_type`**（`string`，必需）：膳食类型。可以是：`breakfast`、`lunch`、`dinner`、`side`、`dessert`、`snack` 或 `drink` 之一。
- **`recipe_id`**（`string`，可选）：要计划的食谱的 ID 或 slug。
- **`note_title`**（`string`，可选）：膳食备注的标题。
- **`note_text`**（`string`，可选）：膳食备注的描述。

## 响应数据

此动作可以返回数据。响应变量是可选的。如果设置了它，可以在同一自动化或脚本的后续步骤中使用这些数据。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

## 了解更多

- 请提供要计划的食谱（`recipe_id`）或膳食备注（`note_title`，可选 `note_text`）之一。
- 若要计划一个随机食谱，请使用 [`mealie.set_random_mealplan`](/home-assistant/actions/mealie.set_random_mealplan/) 动作。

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



- [设置随机膳食计划](/home-assistant/actions/mealie.set_random_mealplan/)：在 Mealie 中为特定日期计划一个随机食谱。




- [获取膳食计划](/home-assistant/actions/mealie.get_mealplan/)：获取 Mealie 指定日期范围内的膳食计划。




- [删除膳食计划](/home-assistant/actions/mealie.delete_mealplan/)：删除 Mealie 中已有的膳食计划。




- [更新膳食计划](/home-assistant/actions/mealie.update_mealplan/)：更新 Mealie 中现有的膳食计划。




- [获取食谱](/home-assistant/actions/mealie.get_recipes/)：在 Mealie 中搜索与您的搜索词匹配的食谱。

---
title: 获取膳食计划
action: mealie.get_mealplan
domain: mealie
response: required
description: 获取 Mealie 指定日期范围内的膳食计划。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - mealie.set_mealplan
  - mealie.set_random_mealplan
  - mealie.update_mealplan
  - mealie.delete_mealplan
  - mealie.get_recipe
search: false
---

# 获取膳食计划

使用此动作（action）获取 Mealie 中指定日期范围内的膳食计划。当您想读取今天的晚餐、在仪表盘上显示它，或在通知中发送它时，此功能非常实用。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化（automation）或脚本（script）中获取膳食计划：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Mealie: 获取膳食计划**。
6. 选择您要使用的 **Mealie 实例**，并设置您想要的日期范围。
7. 在 **响应变量** 字段中，输入一个用于存储数据的名称，例如 `meal_plan`。
8. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体（entity）或标签，而是由您选择 Mealie 实例。

### 用户界面中的选项

- **`Mealie instance`**：要从中获取膳食计划的 Mealie 实例。
- **`Start date`**（可选）：膳食计划的开始日期。未设置时默认为今天。
- **`End date`**（可选）：膳食计划的结束日期。未设置时默认为今天。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `mealie.get_mealplan`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: mealie.get_mealplan
  data:
    config_entry_id: YOUR_MEALIE_CONFIG_ENTRY_ID
    start_date: "2025-06-01"
    end_date: "2025-06-07"
  response_variable: meal_plan
```

</details>

这将获取六月份第一周的膳食计划，并将其存储在 `meal_plan` 响应变量中。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要从中获取膳食计划的 Mealie 配置条目的 ID。
- **`start_date`**（`string`，可选）：膳食计划的开始日期。未设置时默认为今天。
- **`end_date`**（`string`，可选）：膳食计划的结束日期。未设置时默认为今天。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

此动作返回日期范围内的膳食计划条目，位于 `mealplan` 键下。每个条目包括膳食类型（例如 `breakfast` 或 `dinner`）、日期，以及计划中的食谱或备注。

在一个模板传感器中使用响应来列出今天晚餐的简化示例如下：

```yaml
template:
  - triggers:
      - trigger: time_pattern
        hours: /1
    actions:
      - action: mealie.get_mealplan
        data:
          config_entry_id: YOUR_MEALIE_CONFIG_ENTRY_ID
        response_variable: result
    sensor:
      - name: "Dinner today"
        unique_id: mealie_dinner_today
        state: >
          {% raw %}
          {% for meal in result.mealplan if meal.entry_type == "dinner" -%}
          {{ meal.recipe['name'] if meal.recipe is not none else meal.title -}}
          {{ ", " if not loop.last }}
          {%- endfor %}
          {% endraw %}
```

## 其他须知

- 要在响应中查找食谱的 ID 或 slug，请使用 [`mealie.get_recipes`](/home-assistant/actions/mealie.get_recipes/) 动作。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
















## 相关动作

探索相关动作：



- [设置膳食计划](/home-assistant/actions/mealie.set_mealplan/)：在 Mealie 中为特定日期计划一个食谱或膳食备注。




- [设置随机膳食计划](/home-assistant/actions/mealie.set_random_mealplan/)：在 Mealie 中为特定日期计划一个随机食谱。




- [更新膳食计划](/home-assistant/actions/mealie.update_mealplan/)：更新 Mealie 中现有的膳食计划。




- [删除膳食计划](/home-assistant/actions/mealie.delete_mealplan/)：删除 Mealie 中已有的膳食计划。




- [获取食谱](/home-assistant/actions/mealie.get_recipe/)：通过 ID 或 slug 获取 Mealie 食谱。

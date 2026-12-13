---
title: 解析食材
action: mealie.parse_ingredient
domain: mealie
response: required
description: 解析来自 Mealie 的食材，尝试匹配食品项目、数量和单位。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - mealie.add_ingredient
  - mealie.get_recipe
  - mealie.get_shopping_list_items
  - todo.add_item
search: false
---

# 解析食材

使用此动作解析来自 Mealie 的食材，使用选项中设置的识别方法，尝试在您的食品项目中找到匹配项并识别数量和单位。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中解析食材：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Mealie: Parse ingredient**。
6. 选择您要使用的 **Mealie 实例**，并输入您要解析的食材，例如 `1 kg bananas`。
7. 在 **响应变量** 字段中，输入一个名称来存储数据，例如 `ingredient`。
8. 选择 **保存**。

### UI 中的选项

- **`Mealie instance`**：用于解析食材的 Mealie 实例。
- **`Ingredient`**（必需）：要在您的食品项目中查找匹配项并识别数量和单位的食材。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `mealie.parse_ingredient`。将结果存储在响应变量中，以便您可以在后续步骤中使用它：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: mealie.parse_ingredient
  data:
    config_entry_id: YOUR_MEALIE_CONFIG_ENTRY_ID
    ingredient: "1 kg bananas"
  response_variable: ingredient
```

</details>

这将解析与 `1 kg bananas` 匹配的食品、单位和数量，并附带匹配准确度的置信度评分，然后将其存储在 `ingredient` 响应变量中。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：用于解析食材的 Mealie 配置条目的 ID。
- **`ingredient`**（`string`，必需）：要在您的食品项目中查找匹配项并识别数量和单位的食材。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

此动作返回解析后的食材、Mealie 对匹配的置信度，以及您发送的文本。最有用的键包括：
- `input`：您发送的文本，例如 `1 kg bananas`。
- `ingredient.quantity`：数量，例如 `1.0`。
- `ingredient.unit.name`：单位，例如 `kg`。
- `ingredient.food.name`：匹配的食品，例如 `bananas`。
- `ingredient.display`：Mealie 显示的完整食材。
- `confidence.average`：Mealie 对匹配的置信度，范围从 `0` 到 `1`。
- `confidence.acceptable_confidence`：如果置信度足够高，Mealie 待办事项列表会将该项目作为食品而不是备注添加，则为 `true`。

## 了解更多

- 此动作使用 Mealie 集成选项中设置的 **识别方法**。
- `acceptable_confidence` 使用与 Mealie 待办事项列表相同的检查。当 **识别新项目中的食品** 开启时，只有当 `acceptable_confidence` 为 `true` 时，项目才会作为带有单独数量和单位的食品添加。否则，它将作为备注添加。
- 如果 Mealie 完全无法解析文本，此动作将失败并显示消息“Mealie could not parse the ingredient.”。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::













## 相关动作

探索相关动作：



- [添加食材](/home-assistant/actions/mealie.add_ingredient/)：向 Mealie 添加一种食材。




- [获取食谱](/home-assistant/actions/mealie.get_recipe/)：通过 ID 或 slug 获取 Mealie 食谱。




- [获取购物清单项目](/home-assistant/actions/mealie.get_shopping_list_items/)：获取 Mealie 购物清单上的项目。




- [添加待办列表项](/home-assistant/actions/todo.add_item/)：向待办列表添加一个新项目。

---
title: 添加食材
action: mealie.add_ingredient
domain: mealie
description: 向 Mealie 添加一种食材。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - mealie.get_recipe
  - mealie.get_shopping_list_items
  - mealie.parse_ingredient
  - todo.add_item
search: false
---

# 添加食材

使用此动作向 Mealie 添加食材。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中添加食材：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要添加食材的 Mealie 购物清单。
6. 在该目标显示的动作中，在 **Mealie** 下，选择 **添加食材**。
7. 输入您要添加的食材。您可以提供来自 [`Get recipe`](/home-assistant/actions/mealie.get_recipe/) 或 [`Parse ingredient`](/home-assistant/actions/mealie.parse_ingredient/) 动作响应中的 **食材 ID** 和 **单位 ID**，或仅提供备注。
8. 选择 **保存**。

### 界面中的选项

- **`Food ID`**（可选）：要添加的食材 ID。如果省略，则必须添加备注。
- **`Note`**（可选）：要添加的备注。如果省略，则必须添加食材 ID。
- **`Unit ID`**（可选）：要添加的单位 ID。如果省略，则不会添加单位。
- **`Quantity`**（可选）：要添加的数量。如果省略，数量将设置为 0。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `mealie.add_ingredient`。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: mealie.add_ingredient
  target:
    entity_id: todo.YOUR_MEALIE_SHOPPING_LIST
  data:
    food_id: "A_VALID_FOOD_ID"
    unit_id: "A_VALID_UNIT_ID"
    quantity: 2
    note: "Good brand"
```

</details>

这会将食材、备注、单位和数量添加到购物清单。如果食材 ID 或单位 ID 无效，将引发错误。

### YAML 中的选项

- **`food_id`**（`string`，可选）：要添加的 Mealie 食材 ID。如果未提供备注，则为必填。
- **`unit_id`**（`string`，可选）：用于数量的 Mealie 单位 ID。
- **`quantity`**（`float`，可选）：食材的数量。如果省略，默认为 0。
- **`note`**（`string`，可选）：食材的备注。如果未提供食材 ID，则为必填。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 todo 实体 运行动作。

- **实体**：一个特定的 todo 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 todo 实体。
- **区域**：某个房间或区域中的所有 todo 实体。
- **楼层**：某个楼层上的所有 todo 实体。
- **标签**：共享某个标签的所有 todo 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 todo 实体。

## 须知

- 如果食材 ID 或单位 ID 在 Mealie 中无效，动作将失败并显示消息 "An error occurred adding an item to YOUR_GROCERY_LIST."
- 如果既未指定食材 ID 也未指定备注，动作将失败并显示消息 "Provide a food ID or a note to add an ingredient."

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::













## 相关动作

探索相关动作：



- [获取食谱](/home-assistant/actions/mealie.get_recipe/)：通过 ID 或 slug 获取 Mealie 食谱。




- [获取购物清单项目](/home-assistant/actions/mealie.get_shopping_list_items/)：获取 Mealie 购物清单上的项目。




- [解析食材](/home-assistant/actions/mealie.parse_ingredient/)：解析来自 Mealie 的食材，尝试匹配食品项目、数量和单位。




- [添加待办列表项](/home-assistant/actions/todo.add_item/)：向待办列表添加一个新项目。

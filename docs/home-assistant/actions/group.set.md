---
title: 设置分组
action: group.set
domain: group
description: 创建或更新旧式分组。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - group.remove
  - group.reload
search: false
---

# 设置分组

使用此动作创建新的旧式分组或更新现有分组。您通过其对象 ID 来标识分组，并设置其名称、图标、成员和行为。

此动作仅适用于旧式分组。不能用于您在用户界面中创建的新式分组。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要通过自动化或脚本创建或更新分组：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Group: Set group**。
6. 输入 **对象 ID** 以及您想要设置的任何其他选项。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体（entity）或标签。

### 用户界面中的选项

- **`Object ID`**：分组的对象 ID。它用作实体 ID 的一部分，格式为 `group.object_id`。
- **`Name`**：分组的名称。
- **`Icon`**：分组的图标名称。
- **`Entities`**：分组中成员的完整列表。不能与 **添加实体** 或 **移除实体** 同时使用。
- **`Add entities`**：要添加到分组中的成员。不能与 **实体** 或 **移除实体** 同时使用。
- **`Remove entities`**：要从分组中移除的成员。不能与 **实体** 或 **添加实体** 同时使用。
- **`All`**：启用后，只有当分组的所有成员都处于开启状态时，分组才处于开启状态。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `group.set`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: group.set
  data:
    object_id: my_group
    name: "My group"
    entities:
      - light.living_room
      - light.kitchen
```

</details>

这将创建或更新包含两个灯成员的分组 `group.my_group`。

### YAML 中的选项

- **`object_id`**（`string`，必需）：分组的对象 ID。它用作实体 ID 的一部分，格式为 `group.object_id`。
- **`name`**（`string`，可选）：分组的名称。
- **`icon`**（`string`，可选）：分组的图标名称。
- **`entities`**（`list`，可选）：分组中成员的完整列表。不能与 `add_entities` 或 `remove_entities` 同时使用。
- **`add_entities`**（`list`，可选）：要添加到分组中的成员。不能与 `entities` 或 `remove_entities` 同时使用。
- **`remove_entities`**（`list`，可选）：要从分组中移除的成员。不能与 `entities` 或 `add_entities` 同时使用。
- **`all`**（`boolean`，可选，默认 `false`）：启用后，只有当分组的所有成员都处于开启状态时，分组才处于开启状态。

## 了解更多

- 在单次调用中只能使用 `entities`、`add_entities` 或 `remove_entities` 中的一个。它们不能组合使用。
- 使用此动作创建或更新的分组会获得一个设置为 `true` 的 `auto` 属性。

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



- [移除分组](/home-assistant/actions/group.remove/)：移除一个旧式分组。




- [重新加载分组](/home-assistant/actions/group.reload/)：从 YAML 配置重新加载分组。

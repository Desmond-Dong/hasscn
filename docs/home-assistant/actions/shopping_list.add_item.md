---
title: 添加购物清单项目
action: shopping_list.add_item
domain: shopping_list
description: 将一个项目添加到购物清单。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - shopping_list.remove_item
  - shopping_list.complete_item
  - shopping_list.clear_completed_items
search: false
---

# 添加购物清单项目

使用此动作（action）向您的购物清单添加项目。一个常见的用途是当 Home Assistant 检测到您的物品不足时自动添加，例如当设备报告电量低时将电池添加到清单中。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化（automation）或脚本（script）中添加项目：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Shopping list: Add shopping list item**。
6. 输入要添加项目的 **Name**。
7. 选择 **Save**。

### 界面中的选项

- **`Name`**：要添加项目的名称。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `shopping_list.add_item`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: shopping_list.add_item
  data:
    name: "Milk"
```

</details>

### YAML 中的选项

- **`name`**（`string`，必需）：要添加项目的名称。

## 值得了解

- 该项目会被添加到此集成（integration）提供的唯一购物清单中。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当设备电量不足时添加电池

当设备报告电量低时，自动将电池添加到您的购物清单中。

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Remote battery
  - **Below**: `10`
- **Action**: Shopping list: Add shopping list item
  - **Name**: `Batteries`

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Buy batteries when the remote is low"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.remote_battery
      below: 10
  actions:
    - action: shopping_list.add_item
      data:
        name: "Batteries"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::










## 相关动作

探索相关动作：



- [移除购物清单项目](/home-assistant/actions/shopping_list.remove_item/)：从购物清单中移除第一个名称匹配的项目。




- [完成购物清单项目](/home-assistant/actions/shopping_list.complete_item/)：将购物清单中所有名称匹配的未完成项目标记为已完成。




- [清除购物清单中已完成的条目](/home-assistant/actions/shopping_list.clear_completed_items/)：从购物清单中移除已完成的条目。

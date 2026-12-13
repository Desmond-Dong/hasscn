---
title: 清除购物清单中已完成的条目
action: shopping_list.clear_completed_items
domain: shopping_list
description: 从购物清单中移除已完成的条目。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - shopping_list.complete_item
  - shopping_list.complete_all
search: false
---

# 清除购物清单中已完成的条目

使用此动作从购物清单中移除所有已完成的条目，只保留您仍然需要的条目。一个常见的用法是在购物结束后自动整理清单。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中清除已完成的条目：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Shopping list: Clear completed shopping list items**。
6. 选择 **Save**。

### 界面中的选项

此动作没有选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `shopping_list.clear_completed_items`。它不接受任何选项：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: shopping_list.clear_completed_items
```

</details>

### YAML 中的选项

此动作没有选项。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：离开商店时清理清单

当您一离开超市，就清除您已勾选的条目，让清单为下次购物做好准备。

- **触发器**：离开地理区域（zone）
  - **目标**：我
  - **地理区域（zone）**：Supermarket
- **动作**：Shopping list: Clear completed shopping list items

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Tidy shopping list after shopping"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.me
      options:
        zone: zone.supermarket
  actions:
    - action: shopping_list.clear_completed_items
```

</details>

</details>

## 需要了解

- 只会移除已完成的条目。您尚未勾选的条目会保留在清单上。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [完成购物清单项目](/home-assistant/actions/shopping_list.complete_item/)：将购物清单中所有名称匹配的未完成项目标记为已完成。




- [将购物清单中的所有项目标记为已完成](/home-assistant/actions/shopping_list.complete_all/)：将购物清单中的所有项目标记为已完成。

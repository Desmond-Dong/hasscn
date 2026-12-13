---
title: 移除充电计划
action: teslemetry.remove_charge_schedule
domain: teslemetry
description: 从车辆中移除充电计划。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - teslemetry.add_charge_schedule
  - teslemetry.remove_precondition_schedule
search: false
---

# 移除充电计划

**Teslemetry: Remove charge schedule**（移除充电计划）动作会从您的 Tesla 车辆中删除一个基于位置的充电计划。您可以通过计划 ID 来指定要移除的计划。

您可以用它来清理不再需要的计划，例如回家后移除临时的假期充电计划。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中移除充电计划：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Teslemetry: Remove charge schedule**。
6. 选择 **Vehicle**。
7. 输入要移除的 **Schedule ID**。
8. 选择 **Save**。

### 界面中的选项

- **`Vehicle`**：要从中移除计划的车辆。
- **`Schedule ID`**：要移除的计划 ID。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `teslemetry.remove_charge_schedule`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: teslemetry.remove_charge_schedule
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    id: 1
```

</details>

这将移除 ID 为 `1` 的充电计划。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要从中移除计划的车辆 ID。
- **`id`**（`integer`，必需）：要移除的计划 ID。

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



- [添加充电计划](/home-assistant/actions/teslemetry.add_charge_schedule/)：为车辆添加或修改充电计划。




- [移除预热计划](/home-assistant/actions/teslemetry.remove_precondition_schedule/)：从车辆中移除一个预热计划。

---
title: 恢复程序
action: ecobee.resume_program
domain: ecobee
description: 恢复 ecobee 温控器上已编程的时间表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - ecobee.create_vacation
  - ecobee.delete_vacation
search: false
---

# 恢复程序

**ecobee: Resume program**（恢复程序）动作会恢复 ecobee 温控器上预设的已编程时间表。这会取消任何手动温度设置或选定的预设。

这在设置临时温度的自动化结束时非常有用，这样温控器之后会回到其正常的时间表。要取消度假模式，请改用 [Delete vacation](/home-assistant/actions/ecobee.delete_vacation/)（删除度假）动作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中恢复程序：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **ecobee: Resume program**。
6. 可选：选择要恢复的 **Entity**（实体），并打开 **Resume all**。
7. 选择 **Save**。

### 界面中的选项

- **`Entity`**（可选）：要恢复的 ecobee 温控器（一个或多个）。省略则恢复所有 ecobee 温控器。
- **`Resume all`**（可选）：开启时，恢复所有事件并返回到已计划的时间表。关闭时，仅取消最新的活动事件，这种情况很少需要。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `ecobee.resume_program`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: ecobee.resume_program
  data:
    entity_id: climate.living_room
    resume_all: true
```

</details>

这会恢复 `climate.living_room` 上已计划的时间表。

### YAML 中的选项

- **`entity_id`**（`string`，可选）：要恢复的 ecobee 温控器，或温控器列表。省略则恢复 所有 ecobee 温控器。
- **`resume_all`**（`boolean`，可选，默认 `false`）：开启时，恢复所有事件并返回到已计划的时间表。关闭时， 仅取消最新的活动事件，这种情况很少需要。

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



- [创建度假模式](/home-assistant/actions/ecobee.create_vacation/)：在所选的 ecobee 温控器上创建度假模式。




- [删除假期](/home-assistant/actions/ecobee.delete_vacation/)：删除所选 ecobee 温控器上的假期。

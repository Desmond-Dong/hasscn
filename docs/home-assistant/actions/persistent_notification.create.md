---
title: 创建持久通知
action: persistent_notification.create
domain: persistent_notification
description: 在 Home Assistant 前端创建一条持久通知。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - persistent_notification.dismiss
  - persistent_notification.dismiss_all
search: false
---

# 创建持久通知

**持久通知：创建持久通知**动作会在 Home Assistant 前端显示一条持久通知。该通知会一直显示，直到有人将其关闭，因此非常适合用于需要引起注意的消息，例如来自自动化的提醒或警告。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中使用此动作：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建** 来新建一个。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **持久通知：创建持久通知**。
6. 填写 **消息**，以及可选的 **标题** 和 **通知 ID**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Message`**：通知的正文内容。支持 Markdown 格式。
- **`Title`**（可选）：通知的标题。
- **`Notification ID`**（可选）：通知的标识符。当您重复使用相同的 ID 时，将覆盖现有通知，而不是添加新通知。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `persistent_notification.create`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: persistent_notification.create
  data:
    message: "Your message goes here"
    title: "Custom subject"
```

</details>

这将创建一条具有固定标题和消息的通知。

### YAML 中的选项

- **`message`**（`string`，必需）：通知的正文内容。支持 Markdown 格式。
- **`title`**（`string`，可选）：通知的标题。
- **`notification_id`**（`string`，可选）：通知的标识符。当您重复使用相同的 ID 时，将覆盖现有通知，而不是添加新通知。

## Markdown 支持

消息支持 [Markdown 格式语法](https://daringfireball.net/projects/markdown/syntax)。一些示例：

- 一级标题：`# Headline`
- 二级标题：`## Headline`
- 换行：`\n`
- 粗体：`**My bold text**`
- 斜体：`*My italic text*`
- 链接：`[Link](https://www.home-assistant.io/)`
- 图片：`![image](/local/my_image.jpg)`

:::note
此处的 `/local/` 指的是 `.homeassistant/www/` 文件夹。
:::

## 显示运行时信息

要显示运行时信息，请使用[模板](/home-assistant/docs/templating/)。
例如：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: persistent_notification.create
  data:
    title: >
      Thermostat is {{ state_attr('climate.thermostat', 'hvac_action') }}
    message: "Temperature {{ state_attr('climate.thermostat', 'current_temperature') }}"
```

</details>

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



- [关闭持久通知](/home-assistant/actions/persistent_notification.dismiss/)：从 Home Assistant 前端移除单个持久通知。




- [关闭所有持久通知](/home-assistant/actions/persistent_notification.dismiss_all/)：从 Home Assistant 前端移除所有持久通知。

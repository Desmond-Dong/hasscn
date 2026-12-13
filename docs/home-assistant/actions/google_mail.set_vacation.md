---
title: 设置休假自动回复
action: google_mail.set_vacation
domain: google_mail
description: 为 Google Mail 账户设置休假自动回复。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 设置休假自动回复

使用此动作（action）为您的 Google Mail 账户设置休假自动回复。您可以设置自动回复的主题和内容，选择开始和结束时间，并限制哪些人可以收到回复。

这在自动化（automation）中非常实用，例如在休假日历事件开始时开启外出自动回复，并在您返回后将其关闭。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本（script）中设置休假自动回复：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您的 Google Mail 账户。
6. 在该目标显示的动作中，在 **Google Mail** 下，选择 **Set vacation**。
7. 打开 **Enabled** 并输入 **Message**。您还可以选择设置 **Title**、**Start** 和 **End** 日期以及其他选项。
8. 选择 **Save**。

### 界面中的选项

- **`Enabled`**（必需）：打开此项以开始休假自动回复，或关闭以结束。
- **`Message`**（必需）：自动回复邮件的正文。
- **`Title`**（可选）：自动回复邮件的主题。
- **`Plain text`**（可选）：选择以纯文本还是 HTML 格式发送消息。
- **`Restrict to contacts`**（可选）：将自动回复限制为仅发送给您的联系人。
- **`Restrict to domain`**（可选）：将自动回复限制为仅发送给您的域。这仅影响 Google Workspace 账户。
- **`Start`**（可选）：休假的第一天。
- **`End`**（可选）：休假的最后一天。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `google_mail.set_vacation`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: google_mail.set_vacation
  target:
    entity_id: sensor.example_gmail_com_vacation_end_date
  data:
    enabled: true
    title: "On vacation"
    message: "I am on vacation and will reply when I am back."
```

</details>

这将以给定的主题和内容开启休假自动回复。

### YAML 中的选项

- **`enabled`**（`boolean`，必需，默认 `true`）：打开此项以开始休假自动回复，或关闭以结束。
- **`message`**（`string`，必需）：自动回复邮件的正文。
- **`title`**（`string`，可选）：自动回复邮件的主题。
- **`plain_text`**（`boolean`，可选，默认 `true`）：选择以纯文本还是 HTML 格式发送消息。
- **`restrict_contacts`**（`boolean`，可选，默认 `false`）：将自动回复限制为仅发送给您的联系人。
- **`restrict_domain`**（`boolean`，可选，默认 `false`）：将自动回复限制为仅发送给您的域。这仅影响 Google Workspace 账户。
- **`start`**（`string`，可选）：休假的第一天。
- **`end`**（`string`，可选）：休假的最后一天。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 Google Mail entity 运行动作。

- **实体**：一个特定的 Google Mail entity，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 Google Mail entity。
- **区域**：某个房间或区域中的所有 Google Mail entity。
- **楼层**：某个楼层上的所有 Google Mail entity。
- **标签**：共享某个标签的所有 Google Mail entity。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 Google Mail entity。

## 须知

- 要结束休假自动回复，请再次调用此动作并将 **Enabled** 关闭。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

---
title: 发送消息
action: matrix.send_message
domain: matrix
description: 向一个或多个 Matrix 房间发送消息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - matrix.react
search: false
---

# 发送消息

使用此动作向一个或多个 Matrix 房间发送消息，例如发布通知或分享图片。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中发送 Matrix 消息：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Matrix: 发送消息**。
6. 输入 **消息** 和目标房间。可选地，在 **数据** 下设置额外选项。
7. 选择 **保存**。

此动作不支持动作目标。在用户界面中，您需要在 **目标** 字段中设置房间，而不是选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Message`**（必需）：要发送的消息。
- **`Target`**（必需）：接收消息的一个或多个房间。
- **`Data`**（可选）：消息的额外选项。支持 images（要附加的图片路径列表）、format（text 或 html，默认为 text）以及 thread_id（父消息的 ID，用于将此回复归入该话题）。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `matrix.send_message`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: matrix.send_message
  data:
    message: "My cool message"
    target:
      - "#hasstest:matrix.org"
    data:
      images:
        - "/path/to/picture.jpg"
      format: html
      thread_id: "$-abcdeghij_klmnopqrstuvwxyz123"
```

</details>

这会向 `#hasstest:matrix.org` 房间发送一条带有附加图片的消息。

### YAML 中的选项

- **`message`**（`string`，必需）：要发送的消息。
- **`target`**（`list`，必需）：接收消息的一个或多个房间。
- **`data`**（`map`，可选）：消息的额外选项。支持 images（要附加的图片路径列表）、format（text 或 html，默认为 text）以及 thread_id（父消息的 ID，用于将此回复归入该话题）。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

如果消息中出现了 `@room` 但没有产生提醒，请参阅 [房间提及](/home-assistant/integrations/matrix/#room-mentions) 以了解该集成的限制以及需要检查的通知设置。




## 相关动作

探索相关动作：



- [React](/home-assistant/actions/matrix.react/)：向 Matrix 房间中的消息发送回应。

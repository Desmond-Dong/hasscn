---
title: 发送消息
action: system_bridge.send_message
domain: system_bridge
description: 向运行 System Bridge 的计算机发送通知。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - system_bridge.dismiss_message
  - notify.send_message
search: false
---

# 发送消息

**System Bridge: Send message** 动作会向运行 System Bridge 的计算机发送通知。当你需要按钮、紧急程度，或点击通知时要执行的动作等通知选项时，请使用它。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本发送通知：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create** 以新建一个。
3. 如果你要设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择你想要控制的内容。在 **By target**（参见[目标](#targets)）下，选择该计算机的 System Bridge 通知实体。
6. 从该目标显示的动作中，选择 **Send message**。
7. 输入消息以及任何可选的通知设置。
8. 选择 **Save**。

### UI 中的选项

- **`Message`**（必需）：通知的消息正文。
- **`Title`**（可选）：通知标题。默认为 Home Assistant。
- **`Icon`**（可选）：计算机上的图标名称或图像路径。
- **`Urgency`**（可选）：通知的紧急程度。紧急通知会一直保留，直到被关闭。仅限 Linux。
- **`Duration`**（可选）：通知显示多长时间。
- **`Buttons`**（可选）：最多三个按钮。每个按钮都有一个 ID 和一个标签。仅限 Linux 和 Windows。
- **`Sound`**（可选）：计算机上的声音文件路径。仅限 Linux。
- **`URL`**（可选）：点击通知时在计算机上打开的 URL。不能与 Path 同时使用。
- **`Path`**（可选）：点击通知时在计算机上打开的文件或文件夹。不能与 URL 同时使用。

:::important
只有管理员可以使用此动作，因为 **URL** 和 **Path** 决定点击通知时在计算机上打开什么。
:::

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `system_bridge.send_message`。它会返回通知的 `id`，你可以用它来匹配其事件或稍后将其关闭。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: system_bridge.send_message
  target:
    entity_id: notify.my_computer
  data:
    title: "Front door"
    message: "Someone's at the door"
    urgency: critical
    duration:
      seconds: 30
    buttons:
      - id: unlock
        label: "Unlock"
      - id: ignore
        label: "Ignore"
    url: "http://homeassistant.local:8123/lovelace/cameras"
  response_variable: notification
```

</details>

响应中包含通知 ID：

```yaml
notify.my_computer:
  id: 12
```

### YAML 中的选项

- **`message`**（`string`，必需）：通知的消息正文。
- **`title`**（`string`，可选）：通知标题。默认为 `Home Assistant`。
- **`icon`**（`string`，可选）：计算机上的图标名称或图像路径。
- **`urgency`**（`string`，可选）：紧急程度级别，为 `low`、`normal` 或 `critical` 之一。
- **`duration`**（`[string, integer, map]`，可选）：通知显示多长时间。
- **`buttons`**（`list`，可选）：最多三个按钮，每个按钮都有一个 `id` 和一个 `label`。
- **`sound`**（`string`，可选）：计算机上的声音文件路径。仅限 Linux。
- **`url`**（`string`，可选）：点击通知时在计算机上打开的 URL。不能与 `path` 同时使用。
- **`path`**（`string`，可选）：点击通知时在计算机上打开的文件或文件夹。不能与 `url` 同时使用。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 notify 实体 运行动作。

- **实体**：一个特定的 notify 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 notify 实体。
- **区域**：某个房间或区域中的所有 notify 实体。
- **楼层**：某个楼层上的所有 notify 实体。
- **标签**：共享某个标签的所有 notify 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 notify 实体。

## 须知

- 在 5.20.0 之前的 System Bridge 版本中，`id` 为空；当计算机没有通知服务时，`id` 为 `0`。
- 按钮 ID 不能为 `default`。当点击通知本身时，System Bridge 会报告 `default`。
- 该动作可以返回一个 `id`，你可以将其与 [关闭消息](/home-assistant/actions/system_bridge.dismiss_message/) 一起使用。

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



- [关闭消息](/home-assistant/actions/system_bridge.dismiss_message/)：关闭发送到 System Bridge 计算机的通知。




- [发送通知消息](/home-assistant/actions/notify.send_message/)：向一个或多个 notify 实体发送通知消息。

---
title: 移除门铃文本
action: unifiprotect.remove_doorbell_text
domain: unifiprotect
description: 从 UniFi Protect 门铃中移除自定义消息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - unifiprotect.add_doorbell_text
search: false
---

# 移除门铃文本

通过此动作，您可以从 UniFi Protect 门铃的可用文本列表中移除自定义消息。使用它可以清理您之前添加且不再需要的消息。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中使用此动作：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建**以新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **UniFi Protect: Remove doorbell text**。
6. 从您要更改的 UniFi Protect 实例中选择一个设备。
7. 在**自定义消息**字段中，输入您要移除的确切文本。
8. 选择**保存**。

### 界面中的选项

- **`UniFi Protect NVR`**：来自您要更改的 UniFi Protect 实例的任意设备。当您有多个 Protect 实例时，这一点很重要。
- **`自定义消息`**：要移除的现有自定义消息。必须与该消息完全匹配。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `unifiprotect.remove_doorbell_text`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: unifiprotect.remove_doorbell_text
  data:
    device_id: 1234567890abcdef1234567890abcdef
    message: "Come in"
```

</details>

这将从该 UniFi Protect 实例的门铃文本选项中移除消息 "Come in"。

### YAML 中的选项

- **`device_id`**（`string`，必需）：来自您要更改的 UniFi Protect 实例的任意设备的 ID。
- **`message`**（`string`，必需）：要移除的现有自定义消息。必须与该消息完全匹配。

## 了解更多

- 您提供的消息必须与现有的门铃文本完全匹配，否则不会移除任何内容。
- 由于此动作针对整个 UniFi Protect 实例，您只需从该实例中选择任意一个设备即可。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在一天结束时移除临时消息

将此动作与[添加门铃文本](/home-assistant/actions/unifiprotect.add_doorbell_text/)配合使用，在白天显示一条消息，并在晚上将其移除。

- **触发器**：时间
  - **在时间**：`18:00`
- **动作**：UniFi Protect: Remove doorbell text

<details>
<summary>按计划移除门铃消息的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Remove the morning doorbell message"
  triggers:
    - trigger: time
      at: "18:00:00"
  actions:
    - action: unifiprotect.remove_doorbell_text
      data:
        device_id: 1234567890abcdef1234567890abcdef
        message: "Leave parcels next door"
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



- [添加门铃文本](/home-assistant/actions/unifiprotect.add_doorbell_text/)：添加一条可显示在 UniFi Protect 门铃上的自定义消息。

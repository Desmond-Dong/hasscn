---
title: 显示消息
action: icloud.display_message
domain: icloud
description: 在 Apple 设备上显示一条消息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - icloud.play_sound
  - icloud.lost_device
  - icloud.update
search: false
---

# 显示消息

**Apple iCloud：显示消息** 动作会在你的某台 Apple 设备上显示一条消息。它还可以同时播放声音。

这对于向设备发送一条留言很有用，例如在丢失的设备上留下说明，或提醒持有该设备的人。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中显示消息：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们在被其他内容调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Apple iCloud：显示消息**。
6. 输入 **账户**、**设备名称** 以及要显示的 **消息**。可选地，启用 **声音**。
7. 选择 **保存**。

此动作不支持目标。在界面中，系统不会提示你选择区域、设备、实体或标签。

### 界面中的选项

- **`Account`**（必需）：该设备所属的 Apple 账户用户名（电子邮件）。
- **`Device name`**（必需）：要显示消息的 Apple 设备名称，与“查找”中显示的一致。
- **`Message`**（必需）：要显示的消息内容。
- **`Sound`**（可选）：显示消息时播放声音。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作引用为 `icloud.display_message`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: icloud.display_message
  data:
    account: "steve@apple.com"
    device_name: "Bob's iPhone"
    message: "Time to head home!"
    sound: true
```

</details>

这会在设备上显示消息并播放声音。

### YAML 中的选项

- **`account`**（`string`，必需）：该设备所属的 Apple 账户用户名（电子邮件）。
- **`device_name`**（`string`，必需）：要显示消息的 Apple 设备名称，与“查找”中显示的 一致。
- **`message`**（`string`，必需）：要显示的消息内容。
- **`sound`**（`boolean`，可选，默认 `false`）：显示消息时播放声音。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：提醒家庭成员回家吃晚饭

当晚饭时间到来时，在某位家庭成员的手机上显示一条消息。

- **触发器**：时间
  - **时间**：`18:00`
- **动作**：Apple iCloud：显示消息

<details>
<summary>显示晚饭提醒的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Dinner reminder"
  triggers:
    - trigger: time
      at: "18:00:00"
  actions:
    - action: icloud.display_message
      data:
        account: "steve@apple.com"
        device_name: "Bob's iPhone"
        message: "Dinner is ready!"
        sound: true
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



- [播放声音](/home-assistant/actions/icloud.play_sound/)：在 Apple 设备上播放丢失设备提示音。




- [丢失设备](/home-assistant/actions/icloud.lost_device/)：将 Apple 设备置于丢失模式。




- [更新](/home-assistant/actions/icloud.update/)：为 Apple 账户上的设备请求位置和状态更新。

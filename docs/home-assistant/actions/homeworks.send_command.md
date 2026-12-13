---
title: 发送命令
action: homeworks.send_command
domain: homeworks
description: 向 Lutron Homeworks 控制器发送自定义命令。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 发送命令

**Lutron Homeworks: 发送命令**动作会向你的 Lutron Homeworks 控制器发送自定义命令。你可以发送单条命令或命令列表。

此动作不针对实体（entity）。相反，你需要提供要发送到的控制器以及要发送的命令。

除了[控制器支持的命令](https://assets.lutron.com/a/documents/hwi%20rs232%20protocol.pdf)之外，还支持特殊命令 `DELAY <ms>`，其中 `<ms>` 是继续执行前等待的毫秒数。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化（automation）或脚本（script）发送命令：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果你正在设置新的自动化，请在 **当…时** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Lutron Homeworks: 发送命令**。
6. 输入 **控制器 ID** 和要发送的 **命令**。
7. 选择 **保存**。

### UI 中的选项

- **`Controller ID`**（必需）：命令发送到的控制器。
- **`Command`**（必需）：要发送给控制器的命令。可以是单条命令或命令列表。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `homeworks.send_command`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: homeworks.send_command
  data:
    controller_id: "homeworks"
    command: "KBP, [02:08:02:01], 1"
```

</details>

这会向控制器发送一条命令。

### YAML 中的选项

- **`controller_id`**（`string`，必需）：命令发送到的控制器。
- **`command`**（`string`，必需）：要发送给控制器的命令。可以是单条命令或命令列表。特殊命令 `DELAY <ms>` 会在继续执行前等待给定的毫秒数。

## 了解更多

要按顺序发送多条命令，请传入一个列表。以下示例发送 `KBP`，等待 0.5 秒，然后发送 `KBR`，以模拟持续半秒的键盘按键操作：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: homeworks.send_command
  data:
    controller_id: "homeworks"
    command:
      - "KBP, [02:08:02:01], 1"
      - "DELAY 500"
      - "KBR, [02:08:02:01], 1"
```

</details>

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在日落时模拟键盘按键

此自动化每天日落时在你的 Homeworks 控制器上模拟一次键盘按键，你可以用它来调用键盘上已编程的场景。

- **触发器**：日落
- **动作**：Lutron Homeworks: 发送命令（按下并释放键盘按键，中间有短暂延迟）
  - **控制器**：`homeworks`

<details>
<summary>日落时调用晚间场景的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Recall evening scene at sunset"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: homeworks.send_command
      data:
        controller_id: "homeworks"
        command:
          - "KBP, [02:08:02:01], 1"
          - "DELAY 500"
          - "KBR, [02:08:02:01], 1"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

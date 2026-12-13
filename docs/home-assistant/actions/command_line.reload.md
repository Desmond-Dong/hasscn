---
title: 重新加载
action: command_line.reload
domain: command_line
description: 从您的 YAML 配置中重新加载命令行（Command Line）配置。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 重新加载

**命令行：重新加载**动作会从您的 YAML 配置中重新加载所有命令行实体（entity）。在您修改了 `configuration.yaml` 中的命令行设置并希望 Home Assistant 无需重启即可应用这些更改时，可以使用此动作。

只有拥有管理员权限的用户才能运行此动作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化（automation）或脚本（script）中使用此动作：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create** 来新建一个。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Command line: Reload**。
6. 选择 **Save**。

此动作不支持目标（target）。在用户界面中，系统不会提示您选择区域（area）、设备（device）、实体或标签（label）。

### 用户界面中的选项

此动作在用户界面中没有额外选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `command_line.reload`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: command_line.reload
```

</details>

这会重新加载您 YAML 配置中定义的所有命令行实体。

### YAML 中的选项

此动作在 YAML 中没有额外选项。

## 了解更多

- 此动作会重新加载您 YAML 配置中定义的每一个命令行传感器（sensor）、二进制传感器（binary sensor）、卷帘（cover）、开关（switch）和通知（notify）实体。
- 由于所有命令行实体都在 YAML 中配置，因此无需担心用户界面管理的实体。
- 如果您没有修改 YAML，运行此动作不会产生任何可见的变化。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：编辑 YAML 后重新加载

如果您编辑了命令行配置并切换一个辅助元素（helper）来应用更改，则无需重启 Home Assistant 即可重新加载。

- **触发器**：状态（state）改变
  - **实体**：Reload command line 辅助元素
  - **到**：On
- **动作**：Command line: Reload

<details>
<summary>通过辅助元素重新加载 Command Line 的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Reload Command Line from a helper"
  triggers:
    - trigger: state
      entity_id: input_boolean.reload_command_line
      to: "on"
  actions:
    - action: command_line.reload
    - action: input_boolean.turn_off
      target:
        entity_id: input_boolean.reload_command_line
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

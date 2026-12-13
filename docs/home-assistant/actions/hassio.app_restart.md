---
title: 重启应用
action: hassio.app_restart
domain: hassio
description: 重启一个 Home Assistant 应用。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - hassio.app_start
  - hassio.app_stop
  - hassio.app_stdin
search: false
---

# 重启应用

使用此动作重启一个正在运行的 应用。常见用途是按计划重启应用，或在应用停止响应时将其恢复，而无需重启整个 Home Assistant。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中重启应用：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Home Assistant Supervisor: Restart app**。
6. 选择要重启的 **App**。
7. 选择 **Save**。

### UI 中的选项

- **`App`**（必需）：要重启的应用。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `hassio.app_restart`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: hassio.app_restart
  data:
    app: core_ssh
```

</details>

使用应用的 slug，您可以在应用页面的 **Settings** > **Add-ons** 下找到它。

### YAML 中的选项

- **`app`**（`string`，必需）：要重启的应用的 slug。

## 了解更多

- 只有管理员才能运行此动作。
- 此动作仅在您运行 Home Assistant Operating System 或 Supervised 安装方式时可用。在 Home Assistant Container 或 Home Assistant Core 上不可用。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：每晚重启一个应用

每天重启一次应用，以保持其平稳运行。

- **Trigger**：Time，时间为 04:00
- **Action**：Home Assistant Supervisor: Restart app
  - **App**：`core_mosquitto`

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Nightly app restart"
  triggers:
    - trigger: time
      at: "04:00:00"
  actions:
    - action: hassio.app_restart
      data:
        app: core_mosquitto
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



- [启动应用](/home-assistant/actions/hassio.app_start/)：启动一个 Home Assistant 应用。




- [停止应用](/home-assistant/actions/hassio.app_stop/)：停止一个 Home Assistant 应用。




- [向应用的标准输入写入数据](/home-assistant/actions/hassio.app_stdin/)：向 Home Assistant 应用的标准输入写入数据。

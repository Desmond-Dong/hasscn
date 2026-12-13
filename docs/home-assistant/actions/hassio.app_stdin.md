---
title: 向应用的标准输入写入数据
action: hassio.app_stdin
domain: hassio
description: 向 Home Assistant 应用的标准输入写入数据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - hassio.app_start
  - hassio.app_stop
  - hassio.app_restart
search: false
---

# 向应用的标准输入写入数据

使用此操作向应用的标准输入（stdin）发送数据。这仅适用于设计为从 stdin 读取命令的应用，因此在使用前请先查阅该应用的文档。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本向应用的标准输入写入数据：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Home Assistant Supervisor: Write data to app stdin**。
6. 选择要写入的 **App**，并输入要发送的 **Input**。
7. 选择 **Save**。

### UI 中的选项

- **`App`**（必需）：要写入的应用。
- **`Input`**（必需）：要写入应用标准输入的数据。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此操作引用为 `hassio.app_stdin`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: hassio.app_stdin
  data:
    app: core_ssh
    input:
      command: "restart"
```

</details>

使用应用的 slug，您可以在应用页面的 **Settings** > **Add-ons** 下找到它。

### YAML 中的选项

- **`app`**（`string`，必需）：要写入的应用的 slug。
- **`input`**（`map`，必需）：要写入应用标准输入的数据。

## 了解更多

- 只有管理员才能运行此操作。
- 此操作仅在您运行 Home Assistant Operating System 或 Supervised 安装方式时可用。在 Home Assistant Container 或 Home Assistant Core 上不可用。
- 应用必须正在运行，并且设计为从 stdin 读取数据。请查阅应用的文档以了解其期望的数据。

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




- [重启应用](/home-assistant/actions/hassio.app_restart/)：重启一个 Home Assistant 应用。

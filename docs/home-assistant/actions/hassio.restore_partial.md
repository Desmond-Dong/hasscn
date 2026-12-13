---
title: 从部分备份恢复
action: hassio.restore_partial
domain: hassio
description: 从部分备份中恢复。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - hassio.restore_full
  - hassio.backup_partial
search: false
---

# 从部分备份恢复

使用此动作恢复备份中的选定部分：Home Assistant 设置、特定应用（apps）和特定文件夹。当你只想回滚其中一项（例如单个应用）而不影响系统其余部分时，这非常方便。

:::caution
恢复操作会用备份中的内容覆盖你选择的部分。在备份创建之后你对这些部分所做的任何更改都将丢失。大多数人是在 UI 的备份页面中执行恢复，而不是通过自动化。
:::

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中从部分备份恢复：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果你在设置新的自动化，请在 **当…时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Home Assistant Supervisor: 从部分备份恢复**。
6. 输入备份的 **Slug**，选择要恢复的内容，并可选地输入其 **密码**。
7. 选择 **保存**。

### UI 中的选项

- **`Slug`**（必需）：要恢复的备份的 slug。
- **`Home Assistant settings`**（可选）：恢复 Home Assistant 设置。
- **`Apps`**（可选）：要从备份中恢复的应用。
- **`Folders`**（可选）：要从备份中恢复的文件夹。
- **`Password`**（可选）：备份的密码（如果备份受密码保护）。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `hassio.restore_partial`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: hassio.restore_partial
  data:
    slug: 1f2e3d4c
    homeassistant: true
```

</details>

你可以在 **设置** > **系统** > **备份** 下找到备份的 slug。

### YAML 中的选项

- **`slug`**（`string`，必需）：要恢复的备份的 slug。
- **`homeassistant`**（`boolean`，可选，默认 `false`）：恢复 Home Assistant 设置。
- **`apps`**（`list`，可选）：要从备份中恢复的应用 slug 列表。
- **`folders`**（`list`，可选）：要从备份中恢复的文件夹列表。
- **`password`**（`string`，可选）：备份的密码（如果备份受密码保护）。

## 了解更多

- 只有管理员才能运行此动作。
- 此动作仅在你运行 Home Assistant Operating System 或 Supervised 安装方式时可用。在 Home Assistant Container 或 Home Assistant Core 上不可用。
- 如果你恢复 Home Assistant 设置，Home Assistant 会在恢复过程中重启，因此会有一段时间不可用。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [从完整备份恢复](/home-assistant/actions/hassio.restore_full/)：从完整备份中恢复。




- [创建部分备份](/home-assistant/actions/hassio.backup_partial/)：创建部分备份。

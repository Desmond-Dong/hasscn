---
title: 创建备份
action: backup.create
domain: backup
description: 为您的 Home Assistant 实例创建一个基本的本地备份。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - backup.create_automatic
search: false
---

# 创建备份

使用此操作可以为您的 Home Assistant 实例快速创建一个本地备份。它始终包含您的 Home Assistant 配置和数据库，并将备份保存到本地存储。

此操作适用于简单的、无需设置的备份。如果您想控制备份的内容、存储位置，或者是否使用密码保护，请配置[自动备份](/home-assistant/common-tasks/general/backups/#setting-up-an-automatic-backup-process)，并改用[创建自动备份](/home-assistant/actions/backup.create_automatic/)操作。

此操作仅在[核心（core）和容器（container）安装方式](/home-assistant/installation/#about-installation-types)上可用。在 Home Assistant Operating System 和 supervised 安装方式上，请使用[创建自动备份](/home-assistant/actions/backup.create_automatic/)。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要通过自动化或脚本创建备份：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Backup: Create backup**。
6. 选择 **Save**。

### 界面中的选项

此操作没有任何选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此操作引用为 `backup.create`。它不接受任何选项：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: backup.create
```

</details>

### YAML 中的选项

此操作没有任何选项。

## 了解更多

- 备份始终包含您的 Home Assistant 配置和数据库。它不包含加载项（add-on）或额外文件夹，也不会使用密码保护。
- 备份仅保存到本地存储，不会上传到任何地方。
- 只有管理员才能运行此操作。
- 备份在后台运行。此操作会立即返回，而不会等待备份完成。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：按需创建本地备份

在您的仪表盘中添加一个按钮，每当您选择它时就创建一个本地备份，例如在您尝试更改配置之前。

- **触发器**：状态改变
  - **实体**：Create backup 辅助元素
- **动作**：Backup: Create backup

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Back up now"
  triggers:
    - trigger: state
      entity_id: input_button.create_backup
  actions:
    - action: backup.create
```

</details>

</details>

### 自动化：每晚创建本地备份

通过每晚在同一时间创建备份，保留一份较新的本地副本。

- **触发器**：时间：03:00
- **动作**：Backup: Create backup

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Nightly local backup"
  triggers:
    - trigger: time
      at: "03:00:00"
  actions:
    - action: backup.create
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



- [创建自动备份](/home-assistant/actions/backup.create_automatic/)：使用你已配置的自动备份设置创建备份。

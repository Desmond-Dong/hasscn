---
title: 创建自动备份
action: backup.create_automatic
domain: backup
description: 使用你已配置的自动备份设置创建备份。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - backup.create
search: false
---

# 创建自动备份

使用此动作，按照你已为自动备份配置好的设置来创建备份。它会完全按照计划备份的内容进行备份，包括相同的加载项、文件夹、密码、位置和保留策略，但它会在你调用时运行。

当你想在自定的时间额外备份一次、在内置自动备份之外再加一层保障，或在做出重大更改之前先备份，这个动作就很有用。你只需在 [![Open **设置** > **系统** > **备份** in your Home Assistant instance.](https://my.home-assistant.io/badges/backup.svg)](https://my.home-assistant.io/redirect/backup/) 的 **备份设置** 中配置一次备份内容，此动作便会沿用这些设置。

此动作适用于所有安装类型。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本创建备份：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **备份：创建自动备份**。
6. 选择 **保存**。

### 界面中的选项

此动作没有选项。它使用你已配置的备份设置。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作引用为 `backup.create_automatic`。它不接受任何选项：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: backup.create_automatic
```

</details>

### YAML 中的选项

此动作没有选项。它使用你已配置的备份设置。

## 须知

- 此动作遵循你在 **备份设置** 中设置的所有内容，因此它会上传到相同的位置、应用相同的密码，并遵循与计划备份相同的保留策略。
- 只有管理员才能运行此动作。
- 备份在后台运行。此动作会立即返回，无需等待备份完成。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：每晚额外备份一次

内置自动备份已按计划运行。如果你希望在其他时间再获得一份安全副本，例如在每晚维护例程之前，你可以自行触发一次备份。

- **触发器**：时间：04:00
- **动作**：备份：创建自动备份

<details>
<summary>显示示例 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Extra nightly backup"
  triggers:
    - trigger: time
      at: "04:00:00"
  actions:
    - action: backup.create_automatic
```

</details>

</details>

### 自动化：在 Home Assistant 更新前创建新备份

当出现新的 Home Assistant 更新时，立即创建一份新备份。这样在安装更新之前，你始终有一份最近的备份可以回退。

- **触发器**：状态改变
  - **实体**：Home Assistant core update
  - **变为**：开
- **动作**：备份：创建自动备份

<details>
<summary>显示示例 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Back up when an update is available"
  triggers:
    - trigger: state
      entity_id: update.home_assistant_core_update
      to: "on"
  actions:
    - action: backup.create_automatic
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



- [创建备份](/home-assistant/actions/backup.create/)：为您的 Home Assistant 实例创建一个基本的本地备份。

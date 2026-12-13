---
title: 创建完整备份
action: hassio.backup_full
domain: hassio
response: optional
description: 创建完整备份。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - hassio.backup_partial
  - hassio.restore_full
search: false
---

# 创建完整备份

使用此操作可以创建系统的完整备份。完整备份包含 Home Assistant、所有应用及其数据，因此以后出现问题时可恢复全部内容。常见用途是每晚自动备份，或在安装更新前进行备份。

此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

从自动化或脚本创建完整备份：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在其它对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加操作**。
5. 搜索并选择 **Home Assistant Supervisor: Create a full backup**。
6. 可选：填写下面描述的选项。
7. 选择 **保存**。

### 界面中的选项

- **`Name`**（可选）：备份的名称。如果留空，则使用当前日期和时间。
- **`Password`**（可选）：用于保护备份的密码。
- **`Compressed`**（可选）：压缩备份文件。默认启用压缩。
- **`Location`**（可选）：用于存放备份的网络存储的名称。如果留空，备份将存储在本地。
- **`Home Assistant exclude database`**（可选）：从备份中排除 Home Assistant 数据库文件。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，请将此操作称为 `hassio.backup_full`。基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: hassio.backup_full
  data:
    name: "Manual full backup"
```

</details>

### YAML 中的选项

- **`name`**（`string`，可选）：备份的名称。如果省略此项，则使用当前日期和时间。
- **`password`**（`string`，可选）：用于保护备份的密码。
- **`compressed`**（`boolean`，可选，默认 `true`）：压缩备份文件。
- **`location`**（`string`，可选）：用于存放备份的网络存储的名称。如果省略此项，备份将存储在本地。
- **`homeassistant_exclude_database`**（`boolean`，可选，默认 `false`）：从备份中排除 Home Assistant 数据库文件。

## 响应数据

此动作可以返回数据。响应变量是可选的。如果设置了它，可以在同一自动化或脚本的后续步骤中使用这些数据。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应中包含所创建备份的 slug。例如，你可以使用该 slug 来复制或引用该备份。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: hassio.backup_full
  data:
    name: "Manual full backup"
  response_variable: backup
```

</details>

随后 `backup` 变量中会保存该 slug：

```yaml
backup: 1f2e3d4c
```

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：每晚创建完整备份

每晚自动创建完整备份，这样你始终有一个较新的备份可用作回退。

- **触发器**：时间，03:00
- **操作**：Home Assistant Supervisor: Create a full backup
  - **名称**：`Nightly backup`

<details>
<summary>显示示例 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Nightly full backup"
  triggers:
    - trigger: time
      at: "03:00:00"
  actions:
    - action: hassio.backup_full
      data:
        name: "Nightly backup"
```

</details>

</details>

### 自动化：核心更新前创建完整备份

当 Home Assistant Core 有可用更新时创建完整备份，以便在更新引发问题时回滚。

- **触发器**：状态变化
  - **实体**：Home Assistant core update
  - **变为**：Update available
- **操作**：Home Assistant Supervisor: Create a full backup
  - **名称**：`Before core update`

<details>
<summary>显示示例 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Backup before a core update"
  triggers:
    - trigger: state
      entity_id: update.home_assistant_core_update
      to: "on"
  actions:
    - action: hassio.backup_full
      data:
        name: "Before core update"
```

</details>

</details>

## 须知

- 只有管理员才能运行此操作。
- 此操作仅在运行 Home Assistant Operating System 或 Supervised 安装方式时可用。在 Home Assistant Container 或 Home Assistant Core 上不可用。
- 备份在后台运行。根据系统的规模，可能要过一段时间才能完成。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [创建部分备份](/home-assistant/actions/hassio.backup_partial/)：创建部分备份。




- [从完整备份恢复](/home-assistant/actions/hassio.restore_full/)：从完整备份中恢复。

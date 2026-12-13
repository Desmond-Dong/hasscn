---
title: 创建部分备份
action: hassio.backup_partial
domain: hassio
response: optional
description: 创建部分备份。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - hassio.backup_full
  - hassio.restore_partial
search: false
---

# 创建部分备份

使用此动作创建部分备份，你可以精确选择要包含的内容：Home Assistant 设置、特定应用和特定文件夹。常见的用法是：频繁地做一个小规模的、仅包含 Home Assistant 设置的备份，同时另外执行频率较低的全量备份。

此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本创建部分备份：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Home Assistant Supervisor: Create a partial backup**。
6. 选择要包含的内容，并可选地填写下文描述的其他选项。
7. 选择 **保存**。

### 界面中的选项

- **`Home Assistant settings`**（可选）：在备份中包含 Home Assistant 设置。
- **`Apps`**（可选）：要包含在备份中的应用。
- **`Folders`**（可选）：要包含在备份中的文件夹。
- **`Name`**（可选）：备份的名称。如果留空，则使用当前日期和时间。
- **`Password`**（可选）：用于保护备份的密码。
- **`Compressed`**（可选）：压缩备份文件。默认开启压缩。
- **`Location`**（可选）：用于存放备份的网络存储名称。如果留空，备份将存储在本地。
- **`Home Assistant exclude database`**（可选）：从备份中排除 Home Assistant 数据库文件。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `hassio.backup_partial`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: hassio.backup_partial
  data:
    name: "Settings backup"
    homeassistant: true
```

</details>

对于 `apps`，请使用每个应用的 slug（标识符），你可以在应用的页面上、**设置** > **加载项** 下找到它。

### YAML 中的选项

- **`homeassistant`**（`boolean`，可选，默认 `false`）：在备份中包含 Home Assistant 设置。
- **`apps`**（`list`，可选）：要包含在备份中的应用 slug 列表。
- **`folders`**（`list`，可选）：要包含在备份中的文件夹列表。
- **`name`**（`string`，可选）：备份的名称。如果省略此项，则使用当前日期和时间。
- **`password`**（`string`，可选）：用于保护备份的密码。
- **`compressed`**（`boolean`，可选，默认 `true`）：压缩备份文件。
- **`location`**（`string`，可选）：用于存放备份的网络存储名称。如果省略此项，备份将存储在本地。
- **`homeassistant_exclude_database`**（`boolean`，可选，默认 `false`）：从备份中排除 Home Assistant 数据库文件。

## 响应数据

此动作可以返回数据。响应变量是可选的。如果设置了它，可以在同一自动化或脚本的后续步骤中使用这些数据。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应中包含所创建备份的 slug。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: hassio.backup_partial
  data:
    name: "Settings backup"
    homeassistant: true
  response_variable: backup
```

</details>

随后 `backup` 变量中保存该 slug：

```yaml
backup: 1f2e3d4c
```

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：每天备份你的设置

创建一个小规模、高频的备份，仅包含你的 Home Assistant 设置，这样小失误也能轻松撤销。

- **触发器**：时间，02:00
- **动作**：Home Assistant Supervisor: Create a partial backup
  - **名称**：`Daily settings backup`
  - **Home Assistant settings**：开启

<details>
<summary>显示示例 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Daily settings backup"
  triggers:
    - trigger: time
      at: "02:00:00"
  actions:
    - action: hassio.backup_partial
      data:
        name: "Daily settings backup"
        homeassistant: true
```

</details>

</details>

### 自动化：备份特定应用

在备份设置的同时备份几个特定应用，例如在更新它们之前。

- **触发器**：时间
  - **在时间**：`02:30`
- **动作**：Home Assistant Supervisor: Create a partial backup
  - **名称**：`App backup`
  - **Home Assistant settings**：开启
  - **Apps**：`["core_mosquitto", "a0d7b954_nodered"]`

<details>
<summary>显示示例 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Backup selected apps"
  triggers:
    - trigger: time
      at: "02:30:00"
  actions:
    - action: hassio.backup_partial
      data:
        name: "App backup"
        homeassistant: true
        apps:
          - core_mosquitto
          - a0d7b954_nodered
```

</details>

</details>

## 须知

- 只有管理员可以运行此动作。
- 只有在运行 Home Assistant Operating System 或 Supervised 安装方式时，此动作才可用。它在 Home Assistant Container 或 Home Assistant Core 上不可用。
- 要包含 Home Assistant 设置，请将 **Home Assistant settings** 设为开启。较旧的配置在 `folders` 下列出 `"homeassistant"` 仍然可用，但 `homeassistant` 选项是当前实现此功能的方式。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [创建完整备份](/home-assistant/actions/hassio.backup_full/)：创建完整备份。




- [从部分备份恢复](/home-assistant/actions/hassio.restore_partial/)：从部分备份中恢复。

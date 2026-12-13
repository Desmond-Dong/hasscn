---
title: 按 ID 获取进程
action: system_bridge.get_process_by_id
domain: system_bridge
response: required
description: 按进程 ID 从 System Bridge 服务器获取正在运行的进程。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - system_bridge.get_processes_by_name
search: false
---

# 按 ID 获取进程

**System Bridge: 按 ID 获取进程** 动作会按进程 ID (PID) 查找，从 System Bridge 服务器返回单个正在运行的进程。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中按 ID 获取进程：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create** 以开始创建新的自动化或脚本。
3. 如果你正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **System Bridge: 按 ID 获取进程**。
6. 选择 **Bridge** 服务器并输入进程 **ID**。
7. 选择 **Save**。

此动作不支持目标。在界面中，你通过 **Bridge** 字段选择 System Bridge 服务器，而不是选择区域、设备、实体或标签。

### 界面中的选项

- **`Bridge`**（必需）：要与之通信的 System Bridge 服务器。
- **`ID`**（必需）：要获取的进程的 ID。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `system_bridge.get_process_by_id`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: system_bridge.get_process_by_id
  data:
    bridge: 1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d
    id: 17752
  response_variable: process
```

</details>

### YAML 中的选项

- **`bridge`**（`string`，必需）：要与之通信的 System Bridge 服务器的设备 ID。
- **`id`**（`integer`，必需）：要获取的进程的 ID。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应描述匹配的进程，并包含以下字段：

- `id`：进程 ID (PID)。
- `name`：进程的名称。
- `cpu_usage`：进程正在使用的 CPU 百分比。
- `memory_usage`：进程正在使用的内存百分比。
- `created`：进程创建的时间，以 Unix 时间戳表示。
- `path`：服务器上可执行文件的路径。
- `status`：进程的当前状态，例如 `running`。
- `username`：运行该进程的用户。
- `working_directory`：进程的工作目录（如果可用）。

响应示例如下：

```yaml
id: 17752
name: steam.exe
cpu_usage: 0.9
created: 1698951361.6117153
memory_usage: 0.23782578821487121
path: C:\Program Files (x86)\Steam\steam.exe
status: running
username: hostname\user
working_directory:
```

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [按名称获取进程](/home-assistant/actions/system_bridge.get_processes_by_name/)：从 System Bridge 服务器获取名称匹配的运行进程。

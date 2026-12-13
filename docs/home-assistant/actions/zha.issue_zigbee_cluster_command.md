---
title: 发送 Zigbee 集群命令
action: zha.issue_zigbee_cluster_command
domain: zha
description: 向设备上的 Zigbee 集群发送命令。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - zha.issue_zigbee_group_command
  - zha.set_zigbee_cluster_attribute
search: false
---

# 发送 Zigbee 集群命令

使用此操作可以直接向单个设备上的 Zigbee 集群发送命令。这是一个底层工具，用于触发未通过常规实体（entity）公开的设备功能。您需要知道设备的 IEEE 地址、端点、集群以及要发送的命令。

只有具有管理员权限的用户才能运行此操作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化（automation）或脚本（script）中发出集群命令：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Zigbee Home Automation: Issue Zigbee cluster command**。
6. 填写设备、端点、集群、命令以及任何参数。
7. 选择 **Save**。

### 用户界面中的选项

- **`IEEE`**：设备的 IEEE 地址。
- **`Endpoint ID`**：设备上承载该集群的端点。
- **`Cluster ID`**：要将命令发送到的集群。
- **`Cluster type`**（可选）：该集群是输入（服务器）集群还是输出（客户端）集群。默认为输入。
- **`Command`**：要发送的命令的 ID。
- **`Command type`**：该命令是客户端命令还是服务器命令。
- **`Params`**（可选）：要传递给命令的参数，以名称到值的映射形式表示。
- **`Manufacturer`**（可选）：用于该命令的制造商代码。使用 -1 可强制不使用制造商代码。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此操作引用为 `zha.issue_zigbee_cluster_command`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: zha.issue_zigbee_cluster_command
  data:
    ieee: "00:0d:6f:00:05:7d:2d:34"
    endpoint_id: 1
    cluster_id: 8
    command: 1
    command_type: server
    params:
      move_mode: 1
```

</details>

### YAML 中的选项

- **`ieee`**（`string`，必需）：设备的 IEEE 地址。
- **`endpoint_id`**（`integer`，必需）：设备上承载该集群的端点。
- **`cluster_id`**（`integer`，必需）：要将命令发送到的集群。
- **`cluster_type`**（`string`，可选）：该集群是输入（服务器）集群还是输出（客户端）集群，设置为 `in` 或 `out`。默认为 `in`。
- **`command`**（`integer`，必需）：要发送的命令的 ID。
- **`command_type`**（`string`，必需）：该命令是 `client` 命令还是 `server` 命令。
- **`params`**（`map`，可选）：要传递给命令的参数，以名称到值的映射形式表示。
- **`manufacturer`**（`integer`，可选）：用于该命令的制造商代码。使用 -1 可强制不使用制造商代码。

## 了解更多

- 您必须通过 **Params** 字段提供命令参数。
- 集群、命令和端点 ID 因设备而异。您可以在设备页面的 **Manage clusters** 下查找它们。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [发送 Zigbee 组命令](/home-assistant/actions/zha.issue_zigbee_group_command/)：向一组设备上的 Zigbee 簇发送命令。




- [设置 Zigbee 集群属性](/home-assistant/actions/zha.set_zigbee_cluster_attribute/)：向设备上的 Zigbee 集群属性写入一个值。

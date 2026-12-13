---
title: 发送 Zigbee 组命令
action: zha.issue_zigbee_group_command
domain: zha
description: 向一组设备上的 Zigbee 簇发送命令。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - zha.issue_zigbee_cluster_command
  - zha.set_zigbee_cluster_attribute
search: false
---

# 发送 Zigbee 组命令

使用此动作可以一次性向整个 Zigbee 组上的 Zigbee 簇发送命令。这是一个底层工具，让你可以用一条命令控制组内的所有成员，而无需逐个寻址每台设备。你需要知道组的地址、簇以及要发送的命令。

只有拥有管理员权限的用户才能运行此动作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中发送组命令：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Zigbee Home Automation: Issue Zigbee group command**。
6. 填写组、簇、命令以及任何参数。
7. 选择 **保存**。

### 界面中的选项

- **`Group`**：要向其发送命令的组的十六进制地址。
- **`Cluster ID`**：要向其发送命令的簇。
- **`Cluster type`**（可选）：该簇是输入（服务器）簇还是输出（客户端）簇。默认为输入。
- **`Command`**：要发送的命令的 ID。
- **`Args`**（可选）：要传递给命令的参数，以列表形式。
- **`Manufacturer`**（可选）：用于该命令的制造商代码。使用 -1 可强制不使用制造商代码。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `zha.issue_zigbee_group_command`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: zha.issue_zigbee_group_command
  data:
    group: "0x0222"
    cluster_id: 6
    command: 1
```

</details>

这会向组内的每台设备发送开/关簇的开命令。

### YAML 中的选项

- **`group`**（`string`，必需）：要向其发送命令的组的十六进制地址。
- **`cluster_id`**（`integer`，必需）：要向其发送命令的簇。
- **`cluster_type`**（`string`，可选）：该簇是输入（服务器）簇还是输出（客户端）簇，设置为 `in` 或 `out`。默认为 `in`。
- **`command`**（`integer`，必需）：要发送的命令的 ID。
- **`args`**（`list`，可选）：要传递给命令的参数，以列表形式。
- **`manufacturer`**（`integer`，可选）：用于该命令的制造商代码。使用 -1 可强制不使用制造商代码。

## 了解更多

- 该组必须已经存在。你可以在 ZHA 配置页面上创建 Zigbee 组。
- 簇和命令的 ID 取决于组背后的设备类型。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [发送 Zigbee 集群命令](/home-assistant/actions/zha.issue_zigbee_cluster_command/)：向设备上的 Zigbee 集群发送命令。




- [设置 Zigbee 集群属性](/home-assistant/actions/zha.set_zigbee_cluster_attribute/)：向设备上的 Zigbee 集群属性写入一个值。

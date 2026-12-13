---
title: 设置 Zigbee 集群属性
action: zha.set_zigbee_cluster_attribute
domain: zha
description: 向设备上的 Zigbee 集群属性写入一个值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - zha.issue_zigbee_cluster_command
  - zha.issue_zigbee_group_command
search: false
---

# 设置 Zigbee 集群属性

使用此动作可以直接向设备上的 Zigbee 集群属性写入一个值。这是一个低级工具，用于微调设备行为或解决未通过常规实体（entity）暴露的设备怪癖。你需要知道设备的 IEEE 地址、端点（endpoint）、集群（cluster）以及要更改的属性（attribute）。

只有拥有管理员权限的用户才能运行此动作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中设置集群属性：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Zigbee Home Automation: Set Zigbee cluster attribute**。
6. 填写设备、端点、集群、属性和值。
7. 选择 **保存**。

### 用户界面中的选项

- **`IEEE`**：设备的 IEEE 地址。
- **`Endpoint ID`**：设备上包含该集群的端点。
- **`Cluster ID`**：包含该属性的集群。
- **`Cluster type`**（可选）：该集群是输入（服务器）集群还是输出（客户端）集群。默认为输入。
- **`Attribute`**：要写入的属性的 ID。
- **`Value`**：要写入该属性的值。
- **`Manufacturer`**（可选）：用于写入操作的制造商代码。使用 -1 可强制不使用制造商代码。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `zha.set_zigbee_cluster_attribute`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: zha.set_zigbee_cluster_attribute
  data:
    ieee: "00:0d:6f:00:05:7d:2d:34"
    endpoint_id: 1
    cluster_id: 8
    attribute: 17
    value: 50
```

</details>

### YAML 中的选项

- **`ieee`**（`string`，必需）：设备的 IEEE 地址。
- **`endpoint_id`**（`integer`，必需）：设备上包含该集群的端点。
- **`cluster_id`**（`integer`，必需）：包含该属性的集群。
- **`cluster_type`**（`string`，可选）：该集群是输入（服务器）集群还是输出（客户端）集群，设置为 `in` 或 `out`。默认为 `in`。
- **`attribute`**（`integer`，必需）：要写入的属性的 ID。
- **`value`**（`integer`，必需）：要写入该属性的值。
- **`manufacturer`**（`integer`，可选）：用于写入操作的制造商代码。使用 -1 可强制不使用制造商代码。

## 注意事项

- 集群、属性和端点 ID 因设备而异。你可以在设备页面的 **管理集群** 下查找它们。
- 向属性写入错误的值可能导致设备行为异常。运行动作前请仔细核对数值。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [发送 Zigbee 集群命令](/home-assistant/actions/zha.issue_zigbee_cluster_command/)：向设备上的 Zigbee 集群发送命令。




- [发送 Zigbee 组命令](/home-assistant/actions/zha.issue_zigbee_group_command/)：向一组设备上的 Zigbee 簇发送命令。

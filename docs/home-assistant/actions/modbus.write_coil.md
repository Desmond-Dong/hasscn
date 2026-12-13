---
title: 写入线圈
action: modbus.write_coil
domain: modbus
description: 将一个状态写入一个或多个 Modbus 线圈。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - modbus.write_register
  - modbus.stop
  - modbus.reload
search: false
---

# 写入线圈

**Modbus：写入线圈** 动作会将开启或关闭状态写入已连接设备上的一个或多个 Modbus 线圈。可使用它直接在硬件上切换输出、继电器或其他二进制控制。

你可以写入单个状态或状态列表。单个状态使用 Modbus 功能码 `0x05`（写入单个线圈），而列表使用功能码 `0x0F`（写入多个线圈）。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中使用此动作：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建** 以开始新建一个。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Modbus：写入线圈**。
6. 填写地址、要写入的状态，以及可选的设备地址和集线器。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示你选择区域、设备、实体或标签。相反，你按名称选择 Modbus 集线器。

### UI 中的选项

- **`Address`**：要写入的线圈的地址。
- **`State`**：要写入的单个状态或状态列表。
- **`Slave`**（可选）：Modbus 网络上的设备（从站）地址。默认为 1。
- **`Hub`**（可选）：要使用的 Modbus 集线器的名称。默认为 `modbus_hub`。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `modbus.write_coil`。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: modbus.write_coil
  data:
    address: 17
    state: true
```

</details>

这会使用默认集线器开启地址 `17` 处的线圈。

### YAML 中的选项

- **`address`**（`integer`，必需）：要写入的线圈的地址。
- **`state`**（`any`，必需）：单个状态或状态列表。单个状态调用 Modbus 功能码 `0x05`，列表调用功能码 `0x0F`。
- **`slave`**（`integer`，可选）：Modbus 网络上的设备（从站）地址，介于 0 和 255 之间。默认为 1。
- **`hub`**（`string`，可选，默认 `modbus_hub`）：要使用的 Modbus 集线器的名称。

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



- [写入寄存器](/home-assistant/actions/modbus.write_register/)：将一个值写入一个或多个 Modbus 保持寄存器。




- [停止](/home-assistant/actions/modbus.stop/)：停止 Modbus hub 并关闭其连接。




- [重新加载](/home-assistant/actions/modbus.reload/)：从您的 YAML 配置中重新加载 Modbus 配置。

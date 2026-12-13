---
title: 写入寄存器
action: modbus.write_register
domain: modbus
description: 将一个值写入一个或多个 Modbus 保持寄存器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - modbus.write_coil
  - modbus.stop
  - modbus.reload
search: false
---

# 写入寄存器

**Modbus：写入寄存器** 动作会将一个值写入已连接设备上的一个或多个 Modbus 保持寄存器。用于将设定值、命令或其他数值直接发送到您的硬件。

您可以写入单个值或值列表。单个值使用 Modbus 功能码 `0x06`（写入单个寄存器），而列表使用功能码 `0x10`（写入多个寄存器）。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中使用此动作：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化或脚本，或选择 **创建** 以开始新建一个。
3. 如果要设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Modbus：写入寄存器**。
6. 填写地址、要写入的值，并可选择填写设备地址和集线器。
7. 选择 **保存**。

此动作不支持目标。在界面中，不会提示您选择区域、设备、实体或标签。您需要按名称选择 Modbus 集线器。

### 界面中的选项

- **`地址`**：要写入的寄存器地址。
- **`值`**：单个值或 16 位值列表。要设置像 `0x0004` 这样的值，您可能需要反转字节顺序，例如 `[4, 0]`，具体取决于设备的字节顺序。
- **`从站`**（可选）：Modbus 网络上的设备（从站）地址。默认为 1。
- **`集线器`**（可选）：要使用的 Modbus 集线器名称。默认为 `modbus_hub`。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作引用为 `modbus.write_register`。基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: modbus.write_register
  data:
    address: 138
    value: 42
```

</details>

这会将值 `42` 写入默认集线器上的寄存器 `138`。

### YAML 中的选项

- **`address`**（`integer`，必需）：要写入的寄存器地址。
- **`value`**（`any`，必需）：单个值或 16 位值列表。单个值调用 Modbus 功能码 `0x06`，列表调用功能码 `0x10`。要设置像 `0x0004` 这样的值，您可能需要反转字节顺序，例如 `[4, 0]`，具体取决于设备的字节顺序。
- **`slave`**（`integer`，可选）：Modbus 网络上的设备（从站）地址，介于 0 和 255 之间。默认为 1。
- **`hub`**（`string`，可选，默认 `modbus_hub`）：要使用的 Modbus 集线器名称。

## 须知

- 是否需要反转字节顺序或字顺序取决于设备以及您 CPU 的字节顺序。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 写入 float32 值

要写入 `float32` 值，请使用网络格式。例如，`10.0` 按网络顺序的十六进制表示为 `0x41200000`，将其写为两个 16 位寄存器。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: modbus.write_register
  data:
    address: 138
    slave: 1
    hub: modbus_hub
    value:
      - 0x4120
      - 0x0000
```

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::










## 相关动作

探索相关动作：



- [写入线圈](/home-assistant/actions/modbus.write_coil/)：将一个状态写入一个或多个 Modbus 线圈。




- [停止](/home-assistant/actions/modbus.stop/)：停止 Modbus hub 并关闭其连接。




- [重新加载](/home-assistant/actions/modbus.reload/)：从您的 YAML 配置中重新加载 Modbus 配置。

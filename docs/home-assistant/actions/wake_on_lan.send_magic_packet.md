---
title: 发送魔术封包
action: wake_on_lan.send_magic_packet
domain: wake_on_lan
description: 发送魔术封包，以唤醒支持 Wake-on-LAN 功能的设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 发送魔术封包

使用此动作通过 [Wake-on-LAN](https://en.wikipedia.org/wiki/Wake-on-LAN) 发送_魔术封包_来唤醒设备，例如在自动化中打开一台计算机。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本发送魔术封包：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Wake on LAN: Send magic packet**。
6. 输入要唤醒的设备的 **MAC 地址**，并根据需要填写其他选项。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。您需要通过 **MAC 地址** 选项输入设备的 MAC 地址。

### 用户界面中的选项

- **`MAC address`**：要唤醒的设备的 MAC 地址。
- **`SecureOn password`**：要附加到魔术封包的 SecureOn 密码，采用 6 字节十六进制格式。例如，`00:aa:22:bb:33:cc`。
- **`Broadcast address`**：发送魔术封包的目标 IP 地址。默认为 `255.255.255.255`，通常无需更改。
- **`Broadcast port`**：发送魔术封包的目标端口。默认为 `9`，通常无需更改。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `wake_on_lan.send_magic_packet`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: wake_on_lan.send_magic_packet
  data:
    mac: "00:40:13:ed:f1:32"
```

</details>

### YAML 中的选项

- **`mac`**（`string`，必需）：要唤醒的设备的 MAC 地址。
- **`secureon_password`**（`string`，可选）：要附加到魔术封包的 SecureOn 密码，采用 6 字节十六进制格式。例如，`00:aa:22:bb:33:cc`。
- **`broadcast_address`**（`string`，可选，默认 `255.255.255.255`）：发送魔术封包的目标 IP 地址。通常无需更改。
- **`broadcast_port`**（`integer`，可选，默认 `9`）：发送魔术封包的目标端口。通常无需更改。

## 值得了解

- 这通常只在目标设备连接到同一网络时才有效。将魔术封包路由到不同的子网需要在路由器上进行特殊配置，或者可能无法实现。实现此功能的路由器特性通常命名为 "IP Helper"，但并非所有路由器都支持它。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

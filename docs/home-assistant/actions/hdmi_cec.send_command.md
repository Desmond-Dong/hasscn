---
title: 发送命令
action: hdmi_cec.send_command
domain: hdmi_cec
description: 向 HDMI-CEC 总线发送一条原始 CEC 命令。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - hdmi_cec.power_on
  - hdmi_cec.standby
  - hdmi_cec.select_device
  - hdmi_cec.update
  - hdmi_cec.volume
search: false
---

# 发送命令

**HDMI-CEC: 发送命令**动作会向 HDMI-CEC 总线发送一条原始 CEC 命令。它为其他动作无法覆盖的情况提供了直接控制能力，让你可以通过源地址、目标地址和命令字节来构造命令，或者直接传入完整的原始命令字符串。

这适用于你确切知道自己需要哪条 CEC 命令的情况。如果你只是想打开或关闭设备、切换输入源或调节音量，使用其他 HDMI-CEC 动作会更简单。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中发送一条原始 CEC 命令：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **那么执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **HDMI-CEC: 发送命令**。
6. 填写所需的命令字段，或者提供完整的 **Raw** 命令。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Source`**（可选）：命令的源地址。十进制数字或十六进制表示的字符串，例如 `0x10`。
- **`Destination`**（可选）：命令的目标地址。十进制数字或十六进制表示的字符串，例如 `0x10`。
- **`Command`**（可选）：命令本身。十进制数字或十六进制表示的字符串，例如 `0x10`。
- **`Raw`**（可选）：格式为 `00:00:00:00` 的完整原始 CEC 命令。设置后，其他字段将被忽略。
- **`Att`**（可选）：命令的可选附加参数。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `hdmi_cec.send_command`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: hdmi_cec.send_command
  data:
    raw: "1f:82:10:00"
```

</details>

这会将该原始 CEC 命令发送到总线上。

### YAML 中的选项

- **`src`**（`string`，可选）：命令的源地址。十进制数字或十六进制表示的字符串，例如 `0x10`。
- **`dst`**（`string`，可选）：命令的目标地址。十进制数字或十六进制表示的字符串，例如 `0x10`。
- **`cmd`**（`string`，可选）：命令本身。十进制数字或十六进制表示的字符串，例如 `0x10`。
- **`raw`**（`string`，可选）：格式为 `00:00:00:00` 的完整原始 CEC 命令，其中前两位数字是源地址和目标地址， 第二个字节是命令，其余字节为命令参数。设置后，其他字段将被忽略。
- **`att`**（`map`，可选）：命令的可选附加参数。

## 了解更多

- 格式为 `00:00:00:00` 的原始命令将源地址和目标地址打包在第一个字节中，命令在第二个字节中，参数则位于其后的字节中。当你提供 **Raw** 命令时，单独的源地址、目标地址和命令字段将被忽略。
- 要确定正确的命令字节，[CEC-o-matic](https://www.cec-o-matic.com/) 工具是一个有用的参考。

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



- [开机](/home-assistant/actions/hdmi_cec.power_on/)：开启 HDMI-CEC 总线上所有支持此功能的设备。




- [待机](/home-assistant/actions/hdmi_cec.standby/)：将 HDMI-CEC 总线上所有支持此功能的设备置于待机状态。




- [选择设备](/home-assistant/actions/hdmi_cec.select_device/)：将某个 HDMI-CEC 设备设为活动信号源。




- [更新](/home-assistant/actions/hdmi_cec.update/)：从总线更新 HDMI-CEC 设备的状态。




- [音量](/home-assistant/actions/hdmi_cec.volume/)：更改 HDMI-CEC 音频系统的音量或静音状态。

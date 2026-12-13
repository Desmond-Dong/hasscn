---
title: 获取键盘信息
action: switchbot.get_keypad_info
domain: switchbot
description: 从 SwitchBot Keypad Vision 设备检索设置、固件和硬件版本以及凭据数量。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 获取键盘信息

使用此动作可从 SwitchBot Keypad Vision 或 Keypad Vision Pro 设备检索当前设置、固件和硬件版本以及汇总的凭据数量。

仅返回已存储凭据的数量，例如 PIN 码、NFC 卡和指纹的数量；不会暴露任何凭据值或生物识别数据。

此动作会将结果返回到响应变量中，你可以在同一自动化或脚本的后续步骤中使用该变量。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本获取键盘信息：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化或脚本，或选择 **Create** 以开始新建一个。
3. 如果你正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中，搜索并选择 **SwitchBot Bluetooth: Get keypad information**。
6. 选择 **Device**。
7. 选择 **Save**。

### UI 中的选项

- **`Device`**（必需）：要从中获取信息的 Keypad Vision 设备。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `switchbot.get_keypad_info`。将结果存储在响应变量中，以便你可以在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: switchbot.get_keypad_info
  data:
    device_id: c2d01328efd261f586e56d914e3af07e
  response_variable: keypad_info
```

</details>

这会从选定的 Keypad Vision 设备检索信息。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要从中获取信息的 Keypad Vision 设备的设备 ID。

## 响应数据

响应包含一个 `basic_info` 映射和一个 `credential_counts` 映射。

`basic_info` 包含以下字段：

- `firmware`：固件版本。
- `hardware`：硬件版本。
- `support_fingerprint`：设备是否支持指纹凭据。
- `lock_button_enabled`：锁定按钮是否已启用。
- `backlight_enabled`：键盘背光是否已启用。
- `backlight_level`：键盘背光亮度级别。
- `prompt_tone_enabled`：提示音是否已启用。

`credential_counts` 包含每种类型已存储凭据的数量，例如 `pin`、`nfc`、`fingerprint`、`duress_pin` 和 `duress_fingerprint`。在 Keypad Vision Pro 设备上，它还包含 `face` 和 `palm_vein`。

响应的简化示例如下所示：

```yaml
basic_info:
  firmware: 2.4
  hardware: 22
  support_fingerprint: 1
  lock_button_enabled: true
  backlight_enabled: true
  backlight_level: 5
  prompt_tone_enabled: true
credential_counts:
  pin: 3
  nfc: 2
  fingerprint: 1
  duress_pin: 1
  duress_fingerprint: 0
```

## 须知

- 此动作适用于 SwitchBot Keypad Vision 和 Keypad Vision Pro 设备。
- 此动作仅按需调用；它不属于集成的定期轮询，以避免额外的蓝牙流量。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

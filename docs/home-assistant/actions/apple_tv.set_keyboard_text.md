---
title: 设置键盘文本
action: apple_tv.set_keyboard_text
domain: apple_tv
description: 在 Apple TV 上当前聚焦的文本输入字段中设置文本。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - apple_tv.append_keyboard_text
  - apple_tv.clear_keyboard_text
search: false
---

# 设置键盘文本

使用此动作在 Apple TV 上当前聚焦的输入字段中设置文本，并替换其中已有的任何文本。这有助于从自动化或脚本中填写搜索框或登录字段。

此动作要生效，Apple TV 上的屏幕键盘必须处于聚焦状态。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置键盘文本：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Apple TV：设置键盘文本**。
6. 选择要将文本发送到的 **Apple TV**，然后输入 **文本**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。

### UI 中的选项

- **`Apple TV`**：要将文本发送到的 Apple TV。
- **`文本`**：要设置的文本。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `apple_tv.set_keyboard_text`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: apple_tv.set_keyboard_text
  data:
    config_entry_id: YOUR_CONFIG_ENTRY_ID
    text: "Severance"
```

</details>

这会将所选 Apple TV 上聚焦的输入字段设置为 `Severance`。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要将文本发送到的 Apple TV 的配置条目 ID。
- **`text`**（`string`，必需）：要设置的文本。

## 须知

- 您可以在 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) > **Apple TV** > 您的设备下找到 `config_entry_id`。它是查看设备页面时 URL 的最后一部分。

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



- [追加键盘文本](/home-assistant/actions/apple_tv.append_keyboard_text/)：将文本追加到 Apple TV 上当前获得焦点的文本输入框。




- [清除键盘文本](/home-assistant/actions/apple_tv.clear_keyboard_text/)：清除 Apple TV 上当前聚焦的文本输入框中的文本。

---
title: 动态文本
action: lcn.dyn_text
domain: lcn
description: 向 LCN-GTxD 显示屏发送动态文本。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - lcn.pck
search: false
---

# 动态文本

此操作向 LCN-GTxD 显示屏发送一行文本。该显示屏支持四行文本，您可以独立设置每一行，每行最多可包含 60 个以 UTF-8 编码的字符。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本发送动态文本：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **LCN: Dynamic text**。
6. 在 **Device** 字段中选择 LCN 模块或组，选择 **Row**，并输入 **Text**。
7. 选择 **Save**。

此操作不支持目标。您需要在 **Device** 字段中选择 LCN 模块或组。

### 用户界面中的选项

- **`Device`**（必需）：接收该命令的 LCN 模块或组。
- **`Row`**（必需）：要设置的文本行，从 1 到 4。
- **`Text`**（必需）：要为指定行发送的文本，最多 60 个字符。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此操作引用为 `lcn.dyn_text`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lcn.dyn_text
  data:
    device_id: 91aa039a2fb6e0b9f9ec7eb219a6b7d2
    row: 1
    text: "Text in row 1"
```

</details>

这会将显示屏的第一行设置为 "Text in row 1"。

### YAML 中的选项

- **`device_id`**（`string`，必需）：LCN 模块或组的设备 ID。
- **`row`**（`integer`，必需）：要设置的文本行，从 1 到 4。
- **`text`**（`string`，必需）：要为指定行发送的文本，最多 60 个字符。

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



- [PCK](/home-assistant/actions/lcn.pck/)：发送任意 PCK 命令。

---
title: 设置备忘录文本
action: velbus.set_memo_text
domain: velbus
description: 在 Velbus 模块的显示屏上显示备忘录文本。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - velbus.sync_clock
  - velbus.scan
  - velbus.clear_cache
search: false
---

# 设置备忘录文本

使用此动作在 VMBGPO、VMBGPOD 和 VMBELO 等 Velbus 模块的显示屏上显示备忘录文本。请确保模块页面已配置为显示备忘录文本。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置备忘录文本：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Velbus: Set memo text**。
6. 选择 **配置条目**，输入模块 **地址** 以及要显示的 **备忘录文本**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Config entry`**（必需）：要发送命令的 Velbus 连接。
- **`Address`**（必需）：模块地址，十进制格式。十进制地址显示在集成页面上所列模块的前方。
- **`Memo text`**（可选）：要显示的文本，最多 64 个字符。留空时将清除备忘录文本。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `velbus.set_memo_text`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: velbus.set_memo_text
  data:
    config_entry: "01JGE8XB3MNPZFA836TTZ3KZ46"
    address: 65
    memo_text: "It's trash day"
```

</details>

这将在地址为 65 的模块上显示该文本。

### YAML 中的选项

- **`config_entry`**（`string`，必需）：要发送命令的 Velbus 连接。
- **`address`**（`integer`，必需）：模块地址，十进制格式。十进制地址显示在集成页面上所列模块的前方。
- **`memo_text`**（`string`，可选）：要显示的文本，最多 64 个字符。留空时将清除备忘录文本。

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



- [同步时钟](/home-assistant/actions/velbus.sync_clock/)：将 Velbus 模块的时钟同步到 Home Assistant 的时钟。




- [扫描](/home-assistant/actions/velbus.scan/)：扫描总线上的 Velbus 模块。




- [清除缓存](/home-assistant/actions/velbus.clear_cache/)：清除 Velbus 缓存并开始新的扫描。

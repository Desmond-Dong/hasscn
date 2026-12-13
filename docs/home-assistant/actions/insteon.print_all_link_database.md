---
title: 打印 All-Link 数据库
action: insteon.print_all_link_database
domain: insteon
description: 打印设备的 All-Link 数据库。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - insteon.load_all_link_database
  - insteon.print_im_all_link_database
search: false
---

# 打印 All-Link 数据库

**Insteon：打印 All-Link 数据库**动作会将设备的 All-Link 数据库（ALDB）打印到 Home Assistant 日志中。这要求先将数据库加载到内存中。

当您想查看设备存储了哪些链接时，例如排查 Insteon 设备之间的链接关系，这会很有用。

要先将数据库加载到内存中，请使用[加载 All-Link 数据库](/home-assistant/actions/insteon.load_all_link_database/)动作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中打印 All-Link 数据库：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您要设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器。当其他对象调用它们时，它们会运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Insteon：打印 All-Link 数据库**。
6. 选择要打印的**实体**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。

### UI 中的选项

- **`实体`**（必需）：要打印的设备。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `insteon.print_all_link_database`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: insteon.print_all_link_database
  data:
    entity_id: light.1a2b3c
```

</details>

这会将给定设备的 All-Link 数据库打印到日志中。

### YAML 中的选项

- **`entity_id`**（`string`，必需）：要打印的设备。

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



- [加载 All-Link 数据库](/home-assistant/actions/insteon.load_all_link_database/)：将设备的 All-Link 数据库加载到内存中。




- [打印 IM All-Link 数据库](/home-assistant/actions/insteon.print_im_all_link_database/)：打印 Insteon 调制解调器的 All-Link 数据库。

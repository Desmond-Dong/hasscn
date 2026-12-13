---
title: 设置记录器默认级别
action: logger.set_default_level
domain: logger
description: 为没有显式级别的记录器设置默认日志级别。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - logger.set_level
search: false
---

# 设置记录器默认级别

使用此操作来设置默认日志级别。该级别适用于没有自己日志级别的集成。当您希望全面查看日志中更多或更少细节时，这非常方便，例如在排查问题时将所有内容提升到 debug 级别。

只有拥有管理员权限的用户才能运行此操作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置默认日志级别：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 从动作列表中，搜索并选择 **Logger: Set logger default level**。
6. 设置您想要用作默认值的 **级别**。
7. 选择 **保存**。

### 用户界面中的选项

- **`Level`**：没有自己级别的集成所使用的默认严重性级别。可选值：debug、info、warning、error、fatal 或 critical。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此操作引用为 `logger.set_default_level`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: logger.set_default_level
  data:
    level: info
```

</details>

### YAML 中的选项

- **`level`**（`string`，必需）：没有自己级别的集成所使用的默认严重性级别。可选值：debug、info、warning、error、fatal 或 critical。

## 了解更多

- 日志级别设置了会被记录的最低严重性。您会看到该级别以及每个更严重级别的消息，而较不严重的消息则被隐藏。从最不严重到最严重，级别依次为 `debug`、`info`、`warning`、`error` 和 `critical`。`fatal` 是 `critical` 的另一个名称。例如，`info` 会记录 info、warning、error 和 critical 消息，但不会记录 debug 消息。更多详情，请参阅[日志级别](/home-assistant/integrations/logger/#log-levels)。
- 此级别仅适用于没有设置特定级别的集成。要为一个或多个特定集成设置级别，请使用[设置记录器级别](/home-assistant/actions/logger.set_level/)操作。
- 当您重启 Home Assistant 时，默认级别会重置，除非您在配置中设置了默认值。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [设置日志记录器级别](/home-assistant/actions/logger.set_level/)：为一个或多个集成设置日志级别。

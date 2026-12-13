---
title: 检查 Home Assistant 配置
action: homeassistant.check_config
domain: homeassistant
description: 检查 Home Assistant YAML 配置文件是否存在错误。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - homeassistant.restart
  - homeassistant.reload_all
search: false
---

# 检查 Home Assistant 配置

使用此操作可以在不应用更改的情况下检查 Home Assistant YAML 配置文件是否存在错误。它会读取并验证这些文件，但不会将其加载到 Home Assistant 中。一个常见的用途是在重启之前确认配置有效。

如果发现错误，Home Assistant 会创建一条持久通知，并将详细信息写入日志。

只有拥有管理员权限的用户才能运行此操作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中检查配置：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Home Assistant Core Integration: Check Home Assistant configuration**。
6. 选择 **Save**。

### UI 中的选项

此操作没有任何选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此操作写作 `homeassistant.check_config`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: homeassistant.check_config
```

</details>

### YAML 中的选项

此操作没有任何选项。

## 了解更多

- 此操作仅检查配置，不会加载或应用任何更改。
- 如果发现错误，请在[日志]([![Open **Settings** > **System** > **Logs** in your Home Assistant instance.](https://my.home-assistant.io/badges/logs.svg)](https://my.home-assistant.io/redirect/logs/))中查看详细信息。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [重启 Home Assistant](/home-assistant/actions/homeassistant.restart/)：在检查配置后重启 Home Assistant。




- [重新加载所有 Home Assistant 配置](/home-assistant/actions/homeassistant.reload_all/)：重新加载所有无需重启即可重新加载的 YAML 配置。

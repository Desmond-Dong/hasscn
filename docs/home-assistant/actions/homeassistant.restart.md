---
title: 重启 Home Assistant
action: homeassistant.restart
domain: homeassistant
description: 在检查配置后重启 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - homeassistant.stop
  - homeassistant.check_config
  - homeassistant.reload_all
related:
  - docs: /common-tasks/general/restarting/#restarting-home-assistant
  - title: 重启 Home Assistant
search: false
---

# 重启 Home Assistant

使用此动作来重启 Home Assistant。在重启之前，Home Assistant 会检查配置。如果检查失败，重启将被取消，以免您留下一个损坏的设置。一个常见的用途是应用那些只有在完全重启后才会生效的更改。

您也可以重启进入安全模式，该模式会在不加载自定义集成和自定义仪表盘卡片的情况下启动 Home Assistant。当其中某一项导致 Home Assistant 无法正常启动时，这会很有用。

只有拥有管理员权限的用户才能运行此动作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中重启 Home Assistant：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Home Assistant Core Integration: Restart Home Assistant**。
6. 要在不加载自定义集成和卡片的情况下启动，请打开 **Safe mode**。
7. 选择 **Save**。

### 用户界面中的选项

- **`Safe mode`**（可选）：在不加载自定义集成和自定义仪表盘卡片的情况下重启。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `homeassistant.restart`。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: homeassistant.restart
```

</details>

要重启进入安全模式：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: homeassistant.restart
  data:
    safe_mode: true
```

</details>

### YAML 中的选项

- **`safe_mode`**（`boolean`，可选，默认 `false`）：在不加载自定义集成和自定义仪表盘卡片的情况下重启。

## 了解更多

- 如果配置检查失败，Home Assistant 不会重启。相反，它会创建一个 ID 为 `persistent_notification.homeassistant_check_config` 的持久通知，并且日志中会显示检查失败的原因。
- 要在不重启的情况下检查配置，请使用[检查 Home Assistant 配置](/home-assistant/actions/homeassistant.check_config/)动作。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::










## 相关动作

探索相关动作：



- [停止 Home Assistant](/home-assistant/actions/homeassistant.stop/)：停止 Home Assistant 实例。




- [检查 Home Assistant 配置](/home-assistant/actions/homeassistant.check_config/)：检查 Home Assistant YAML 配置文件是否存在错误。




- [重新加载所有 Home Assistant 配置](/home-assistant/actions/homeassistant.reload_all/)：重新加载所有无需重启即可重新加载的 YAML 配置。

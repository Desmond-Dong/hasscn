---
title: 重新加载仪表盘资源
action: lovelace.reload_resources
domain: lovelace
description: 从 YAML 配置重新加载仪表盘资源。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - frontend.reload_themes
search: false
---

# 重新加载仪表盘资源

使用此操作可以从 YAML 重新加载您的[仪表盘资源](/home-assistant/dashboards/dashboards/#adding-yaml-dashboards)，而无需重启 Home Assistant。资源是您的仪表盘加载的额外 JavaScript 和 CSS 文件，例如自定义卡片。在 `configuration.yaml` 文件中修改 `lovelace:` 下的 `resources` 列表后，请运行此操作。

仅当您使用 `resource_mode: yaml` 从 YAML 加载资源时，此操作才可用。如果您在 UI 中管理资源，即在 [![Open **Settings** > **Dashboards** in your Home Assistant instance.](https://my.home-assistant.io/badges/lovelace_dashboards.svg)](https://my.home-assistant.io/redirect/lovelace_dashboards/) 中 **Resources** 下的三个点 [mdi:dots-vertical] 菜单中，则无需此操作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中重新加载仪表盘资源：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Dashboards: Reload dashboard resources**。
6. 选择 **Save**。

此操作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。

### UI 中的选项

此操作在 UI 中没有其他选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此操作写作 `lovelace.reload_resources`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lovelace.reload_resources
```

</details>

这将从您的 YAML 配置重新加载仪表盘资源。

### YAML 中的选项

此操作在 YAML 中没有其他选项。

## 了解更多

- 只有管理员才能运行此操作。
- 您也可以从仪表盘中重新加载资源：选择右上角的三个点 [mdi:dots-vertical] 菜单，然后选择 **Reload resources**。
- 如果您的 YAML 配置无法加载，则不会重新加载任何内容，并且此操作会因错误而失败。请查看日志以了解出了什么问题。
- 重新加载后，请刷新浏览器以在已打开的仪表盘中加载新资源。

## 自己试试看

要测试此操作，请打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索 **Dashboards: Reload dashboard resources**，然后选择 **Perform action**。刷新浏览器以加载重新加载后的资源。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [重新加载主题](/home-assistant/actions/frontend.reload_themes/)：从您的 configuration.yaml 文件中重新加载主题配置。

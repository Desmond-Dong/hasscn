---
title: 重新加载所有 Home Assistant 配置
action: homeassistant.reload_all
domain: homeassistant
description: 重新加载所有无需重启即可重新加载的 YAML 配置。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - homeassistant.reload_core_config
  - homeassistant.reload_custom_templates
  - homeassistant.check_config
related:
  - docs: /common-tasks/general/restarting/#reloading-the-yaml-configuration
  - title: 重新加载 YAML 配置
search: false
---

# 重新加载所有 Home Assistant 配置

使用此动作可重新加载所有无需重启 Home Assistant 即可重新加载的 YAML 配置。一个常见用途是：通过一步操作应用你对 YAML 文件所做的更改，而不必分别重新加载每个部分。

它会针对每个支持重新加载的域调用重新加载动作。它还会重新加载核心配置、主题和自定义 Jinja 模板。在重新加载之前，Home Assistant 会运行一次基础配置检查。如果检查失败，则不会重新加载任何内容，并且该动作会引发错误。

只有拥有管理员权限的用户才能运行此动作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中重新加载所有配置：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们会在其他对象调用它们时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Home Assistant Core Integration: Reload all Home Assistant configuration**。
6. 选择 **保存**。

### UI 中的选项

此动作没有选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作引用为 `homeassistant.reload_all`。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: homeassistant.reload_all
```

</details>

### YAML 中的选项

此动作没有选项。

## 须知

- 此动作包含 [重新加载核心配置](/home-assistant/actions/homeassistant.reload_core_config/) 和 [重新加载自定义 Jinja2 模板](/home-assistant/actions/homeassistant.reload_custom_templates/) 动作所完成的工作，以及对主题的重新加载。
- 如果配置检查失败，则不会重新加载任何内容。请修复报告中指出的错误，然后重试。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::










## 相关动作

探索相关动作：



- [重新加载核心配置](/home-assistant/actions/homeassistant.reload_core_config/)：重新加载 YAML 中 homeassistant 部分下的核心配置。




- [重新加载自定义 Jinja2 模板](/home-assistant/actions/homeassistant.reload_custom_templates/)：从你的 custom_templates 文件夹中重新加载自定义 Jinja2 模板。




- [检查 Home Assistant 配置](/home-assistant/actions/homeassistant.check_config/)：检查 Home Assistant YAML 配置文件是否存在错误。

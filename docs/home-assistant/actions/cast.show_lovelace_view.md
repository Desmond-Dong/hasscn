---
title: 通过 Google Cast 显示仪表盘视图
action: cast.show_lovelace_view
domain: cast
description: 在 Google Cast 设备上显示仪表盘视图。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 通过 Google Cast 显示仪表盘视图

使用此动作（action）在 Google Cast 设备上显示特定的仪表盘视图，例如将楼下的总览显示在厨房的显示屏上。这是 Home Assistant Cast 功能，可以通过自动化（automation）或脚本（script）触发。

您需要选择 Cast 设备、要显示的视图，以及可选地指定该视图所属的仪表盘（dashboard）。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中显示仪表盘视图：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Google Cast: 通过 Google Cast 显示仪表盘视图**。
6. 在 **实体（entity）** 字段中选择 Cast 设备，并输入要显示的 **视图路径**。可选地，如果该视图不在您的默认仪表盘上，请设置 **仪表盘路径**。
7. 选择 **保存**。

### 用户界面中的选项

- **`Entity`**（必需）：要在其上显示仪表盘视图的 Cast 媒体播放器。
- **`View path`**（必需）：要显示的仪表盘视图的 URL 路径。
- **`Dashboard path`**（可选）：要显示的仪表盘的 URL 路径。未设置时默认为 `lovelace`。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `cast.show_lovelace_view`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: cast.show_lovelace_view
  data:
    entity_id: media_player.kitchen
    dashboard_path: lovelace-cast
    view_path: downstairs
```

</details>

这将在厨房的 Cast 设备上显示 `lovelace-cast` 仪表盘的 `downstairs` 视图。

### YAML 中的选项

- **`entity_id`**（`string`，必需）：要在其上显示仪表盘视图的 Cast 媒体播放器。
- **`view_path`**（`string`，必需）：要显示的仪表盘视图的 URL 路径。
- **`dashboard_path`**（`string`，可选）：要显示的仪表盘的 URL 路径。未设置时默认为 `lovelace`。

## 了解更多

- 只有管理员才能运行此动作。
- Home Assistant Cast 要求您的 Home Assistant 安装可以通过 HTTPS 访问。如果您使用 Home Assistant Link，这已经自动处理好了。否则，请配置 [**外部 URL**](/home-assistant/integrations/homeassistant/#external_url)。
- 每个仪表盘视图都需要配置 **视图路径** 才能正常工作。请参阅[视图文档](/home-assistant/dashboards/views/#path)。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

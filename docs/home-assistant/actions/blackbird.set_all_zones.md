---
title: 设置所有区域
action: blackbird.set_all_zones
domain: blackbird
description: 一次性将 Blackbird 矩阵切换器上的每个区域都设置为相同的输入源。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 设置所有区域

使用此动作可一步将 Monoprice Blackbird 矩阵切换器上的每个区域切换到相同的输入源。当你希望家中的所有电视都显示同一来源时，这会很方便，例如在所有地方播放同一路视频信号。

此动作始终会更新每个区域。你选择的任何实体或目标都会被忽略，因此无需选择特定区域。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本将所有区域设置为相同来源：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Monoprice Blackbird Matrix Switch: Set all zones**。
6. 在 **源** 字段中，输入要激活的源名称。这是你在配置中定义的源名称之一。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，即使系统提示你选择实体，该动作也始终会更新每个区域。

### UI 中的选项

- **`Source`**（必需）：要将所有区域切换到的源名称。必须与你在配置中定义的某个源名称匹配。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `blackbird.set_all_zones`。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: blackbird.set_all_zones
  data:
    source: BluRay
```

</details>

这会将每个区域切换到名为 `BluRay` 的源。

### YAML 中的选项

- **`source`**（`string`，必需）：要将所有区域切换到的源名称。必须与你在配置中定义的 某个源名称匹配。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

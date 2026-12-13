---
title: 设置区域模式
action: geniushub.set_zone_mode
domain: geniushub
description: 更改 Genius Hub 区域的模式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - geniushub.set_zone_override
  - geniushub.set_switch_override
search: false
---

# 设置区域模式

使用此操作将 Genius Hub 区域更改为其模式之一。此操作会公开标准温控控件中不可用的模式，例如 **Footprint**（足迹）模式。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中设置区域模式：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Genius Hub: Set zone mode**。
6. 选择要更改的区域的 **Entity**（实体），并设置 **Mode**（模式）。
7. 选择 **Save**。

此操作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。区域改为通过 **Entity** 选项进行选择。

### 用户界面中的选项

- **`Entity`**（必需）：您要更改的区域的气候（climate）实体。
- **`Mode`**（必需）：要为区域设置的模式：`off`、`timer` 或 `footprint`。Footprint 模式仅适用于带有房间传感器的暖气片区域。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此操作写作 `geniushub.set_zone_mode`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: geniushub.set_zone_mode
  data:
    entity_id: climate.kitchen
    mode: footprint
```

</details>

这会将 `climate.kitchen` 区域设置为 footprint 模式。

### YAML 中的选项

- **`entity_id`**（`string`，必需）：您要更改的区域的气候（climate）实体。
- **`mode`**（`string`，必需）：要为区域设置的模式：`off`、`timer` 或 `footprint`。Footprint 模式仅适用于带有房间传感器的暖气片区域。

此操作不支持目标。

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



- [设置区域覆盖](/home-assistant/actions/geniushub.set_zone_override/)：在设定的时长内覆盖 Genius Hub 区域的设定点。




- [设置开关覆盖](/home-assistant/actions/geniushub.set_switch_override/)：在设定的时长内打开 Genius Hub 开关。

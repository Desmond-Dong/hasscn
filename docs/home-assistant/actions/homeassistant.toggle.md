---
title: 通用切换
action: homeassistant.toggle
domain: homeassistant
description: 在单个动作中切换任意域下的一个或多个实体的开或关。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - homeassistant.turn_on
  - homeassistant.turn_off
search: false
---

# 通用切换

使用此动作可以切换一个或多个实体的开或关，无论它们属于哪个域（domain）。它的作用类似于 `light.toggle` 或 `switch.toggle`，但不局限于单一域。这意味着您可以在同一个动作中同时切换一个灯和一个开关。一个常见的用法是用单个按钮将一组设备切换到与其当前状态相反的状态。

Home Assistant 会将请求转发给每个实体所属域的对应切换动作。如果某个实体的域不支持切换，则该实体将被跳过。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中切换实体：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Home Assistant Core Integration: Generic toggle**。
6. 在 **Targets** 下（参见[目标](#targets)），选择您想要切换的实体、设备或区域。
7. 选择 **Save**。

### UI 中的选项

此动作除了目标之外没有其他选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `homeassistant.toggle`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: homeassistant.toggle
  target:
    entity_id:
      - light.living_room
      - switch.tv
```

</details>

### YAML 中的选项

此动作除了目标之外没有其他选项。

<a id="targets"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。与大多数动作不同，通用切换动作不限于单一域。您可以将它指向任何可切换的实体组合，例如灯、开关和风扇。

- **实体（entity）**：某个特定实体，例如 `light.living_room`。
- **设备（device）**：属于某个设备的所有实体。
- **区域（area）**：某个房间或区域中的所有实体。
- **楼层（floor）**：某个楼层上的所有实体。
- **标签（label）**：共享某个标签的所有实体。

您可以在一个动作中组合多种目标类型。例如，您可以同时添加单个灯和整个区域。

## 注意事项

- 每个实体都会切换到与其当前状态相反的状态。处于开启状态的实体会被关闭，处于关闭状态的实体会被开启。
- 其域不支持切换的实体会被跳过。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [通用开启](/home-assistant/actions/homeassistant.turn_on/)：在单个动作中开启任意域中的一个或多个实体。




- [通用关闭](/home-assistant/actions/homeassistant.turn_off/)：在单个动作中关闭任意域下的一个或多个实体。

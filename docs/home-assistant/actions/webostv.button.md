---
title: 按钮
action: webostv.button
domain: webostv
description: 模拟按下 LG webOS 电视遥控器上的按钮。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - webostv.command
  - webostv.select_sound_output
search: false
---

# 按钮

使用此动作可以模拟按下 LG webOS 电视遥控器上的按钮。当您想通过自动化或脚本操作屏幕上的菜单时，这非常方便，例如打开主菜单或使用方向键移动选择。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

在自动化或脚本中按下按钮：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **LG webOS TV: Button**。
6. 在 **Entity** 中，选择您要控制的电视。
7. 设置您要按下的 **Button**。
8. 选择 **Save**。

### 用户界面中的选项

- **`Button`**：要按下的按钮名称。已知值包括：LEFT、RIGHT、DOWN、UP、HOME、MENU、BACK、ENTER、DASH、INFO、ASTERISK、CC、EXIT、MUTE、RED、GREEN、BLUE、YELLOW、VOLUMEUP、VOLUMEDOWN、CHANNELUP、CHANNELDOWN、PLAY、PAUSE、NETFLIX、GUIDE、AMAZON 以及 0 到 9。您的电视支持的其他按钮也可能有效。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `webostv.button`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: webostv.button
  target:
    entity_id: media_player.lg_webos_tv
  data:
    button: "HOME"
```

</details>

### YAML 中的选项

- **`button`**（`string`，必需）：要按下的按钮名称。已知值包括：LEFT、RIGHT、DOWN、UP、HOME、MENU、BACK、ENTER、DASH、INFO、ASTERISK、CC、EXIT、MUTE、RED、GREEN、BLUE、YELLOW、VOLUMEUP、VOLUMEDOWN、CHANNELUP、CHANNELDOWN、PLAY、PAUSE、NETFLIX、GUIDE、AMAZON 以及 0 到 9。您的电视支持的其他按钮也可能有效。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 LG webOS TV 运行动作。

- **实体**：一个特定的 LG webOS TV，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 LG webOS TV。
- **区域**：某个房间或区域中的所有 LG webOS TV。
- **楼层**：某个楼层上的所有 LG webOS TV。
- **标签**：共享某个标签的所有 LG webOS TV。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 LG webOS TV。

在用户界面中，此动作使用 **Entity** 字段而不是目标。在那里，您可以选择一台电视。要使用设备、区域、楼层或标签作为目标，请选择动作上的三点菜单 [mdi:dots-vertical]，然后选择 **Edit in YAML**。

## 了解更多

- 按钮名称与电视遥控器上的按键相对应。上面的列表涵盖了常见的按钮，但您的电视可能也接受其他按钮名称。
- 要向电视发送通用命令而不是按下按钮，请使用 [Command](/home-assistant/actions/webostv.command/) 动作。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [命令](/home-assistant/actions/webostv.command/)：向 LG webOS 电视发送通用命令。




- [选择声音输出](/home-assistant/actions/webostv.select_sound_output/)：更改 LG webOS 电视的当前声音输出。

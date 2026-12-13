---
title: 命令
action: webostv.command
domain: webostv
response: optional
description: 向 LG webOS 电视发送通用命令。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - webostv.button
  - webostv.select_sound_output
search: false
---

# 命令

使用此动作向您的 LG webOS 电视发送通用命令。当您想控制没有专属动作的功能时，这会非常方便，例如打开应用或调用电视上的特定端点。

您需要提供命令的端点，并在需要时提供包含额外详情的负载（payload）。已知端点的完整列表可在 [aiowebostv 端点参考](https://github.com/home-assistant-libs/aiowebostv/blob/main/aiowebostv/endpoints.py) 中找到。

此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本发送命令：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **LG webOS TV: Command**。
6. 在 **实体** 中，选择您要控制的电视。
7. 设置 **命令**，并在需要时设置 **负载**。
8. 选择 **保存**。

### 用户界面中的选项

- **`Command`**：要发送的命令的端点，例如 system.launcher/open。
- **`Payload`**（可选）：随命令一起发送的可选负载，以一个或多个键值对的形式提供。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `webostv.command`。一个打开网页的基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: webostv.command
  target:
    entity_id: media_player.lg_webos_tv
  data:
    command: "system.launcher/open"
    payload:
      target: "https://www.google.com"
```

</details>

### YAML 中的选项

- **`command`**（`string`，必需）：要发送的命令的端点，例如 system.launcher/open。
- **`payload`**（`map`，可选）：随命令一起发送的可选负载，以一个或多个键值对的形式提供。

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

在用户界面中，此动作使用 **实体** 字段而不是目标。在那里，您可以选择一台电视。要使用设备、区域、楼层或标签作为目标，请选择动作上的三点菜单 [mdi:dots-vertical]，然后选择 **在 YAML 中编辑**。

## 响应数据

此动作可以返回数据。响应变量是可选的。如果设置了它，可以在同一自动化或脚本的后续步骤中使用这些数据。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应包含来自电视的原始响应。其内容取决于您发送的命令，因此不同端点的字段会有所不同。

## 温馨提示

- 可用的端点及其负载由电视定义，而不是由 Home Assistant 定义。已知端点请参阅 [aiowebostv 端点参考](https://github.com/home-assistant-libs/aiowebostv/blob/main/aiowebostv/endpoints.py)。
- 若要模拟遥控器按键而不是发送端点，请使用 [按钮（Button）](/home-assistant/actions/webostv.button/) 动作。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [按钮](/home-assistant/actions/webostv.button/)：模拟按下 LG webOS 电视遥控器上的按钮。




- [选择声音输出](/home-assistant/actions/webostv.select_sound_output/)：更改 LG webOS 电视的当前声音输出。

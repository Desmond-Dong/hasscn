---
title: 设置颜色
action: amcrest.set_color_bw
domain: amcrest
description: 设置 Amcrest 或 Dahua 摄像头的颜色模式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - amcrest.enable_audio
  - amcrest.disable_audio
search: false
---

# 设置颜色

通过此动作，您可以设置 Amcrest 或 Dahua 摄像头的颜色模式。您可以在彩色、黑白之间切换，或让摄像头自动决定。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中使用此动作：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建** 来新建一个。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Amcrest: Set color**。
6. 在 **实体（entity）** 中，选择您要控制的摄像头。
7. 在 **颜色模式** 字段中，选择您想要的模式。
8. 选择 **保存**。

### 用户界面中的选项

- **`Color mode`**：要设置的颜色模式。选择 `auto` 让摄像头自动决定，`color` 为彩色，或 `bw` 为黑白。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `amcrest.set_color_bw`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: amcrest.set_color_bw
  target:
    entity_id: camera.driveway
  data:
    color_bw: auto
```

</details>

这会将 `camera.driveway` 摄像头设置为自动颜色模式。

### YAML 中的选项

- **`color_bw`**（`string`，必需）：要设置的颜色模式。可选 `auto`、`color` 或 `bw` 之一。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 Amcrest camera 运行动作。

- **实体**：一个特定的 Amcrest camera，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 Amcrest camera。
- **区域**：某个房间或区域中的所有 Amcrest camera。
- **楼层**：某个楼层上的所有 Amcrest camera。
- **标签**：共享某个标签的所有 Amcrest camera。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 Amcrest camera。

在用户界面中，此动作使用 **实体** 字段而不是目标。在那里，您可以选择一个摄像头。要使用设备、区域、楼层或标签作为目标，请选择动作上的三点菜单 [mdi:dots-vertical]，然后选择 **在 YAML 中编辑**。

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



- [启用音频](/home-assistant/actions/amcrest.enable_audio/)：在 Amcrest 或 Dahua 摄像头上启用音频流。




- [禁用音频](/home-assistant/actions/amcrest.disable_audio/)：禁用 Amcrest 或大华摄像头上的音频流。

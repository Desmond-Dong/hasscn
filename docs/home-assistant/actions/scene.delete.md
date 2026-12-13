---
title: 删除场景
action: scene.delete
domain: scene
description: 删除一个临时创建的场景。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - scene.create
  - scene.turn_on
  - scene.reload
search: false
---

# 删除场景

使用此动作可以删除通过[创建场景](/home-assistant/actions/scene.create/)动作创建的场景。当您不再需要一个临时场景，并希望保持场景列表整洁时，此功能非常有用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中删除场景：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您想要控制的对象。在**按目标**下（参见[目标](#targets)），选择您想要删除的场景。
6. 在该目标显示的动作中，选择**删除场景**。
7. 选择**保存**。

### 界面中的选项

除了目标之外，此动作没有其他附加选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `scene.delete`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: scene.delete
  target:
    entity_id: scene.my_scene
```

</details>

这将删除 `scene.my_scene` 场景。

### YAML 中的选项

除了目标之外，此动作没有其他附加 YAML 选项。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 scene 实体 运行动作。

- **实体**：一个特定的 scene 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 scene 实体。
- **区域**：某个房间或区域中的所有 scene 实体。
- **楼层**：某个楼层上的所有 scene 实体。
- **标签**：共享某个标签的所有 scene 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 scene 实体。

## 背景知识

- 此动作仅适用于通过[创建场景](/home-assistant/actions/scene.create/)创建的场景。对于任何其他场景，该动作会失败，并且您会在运行动作的地方看到错误：
  - 对于来自场景编辑器或 YAML 的场景：**The scene scene.my_scene is not created with action `scene.create`.**
  - 对于来自其他集成（如 Hue）的场景：**scene.my_scene is not a valid entity ID of a scene.**
- 要删除您在场景编辑器中创建的场景，请参阅[删除场景](/home-assistant/docs/scene/#deleting-a-scene)。
- 要删除在 YAML 中定义的场景，请将其从您的配置中移除，然后运行[重新加载场景](/home-assistant/actions/scene.reload/)。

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



- [创建场景](/home-assistant/actions/scene.create/)：即时创建一个新场景。




- [激活场景](/home-assistant/actions/scene.turn_on/)：激活一个场景。




- [重新加载场景](/home-assistant/actions/scene.reload/)：从 YAML 配置中重新加载场景。

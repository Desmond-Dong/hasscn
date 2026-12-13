---
title: PTZ 控制
action: amcrest.ptz_control
domain: amcrest
description: 对支持 PTZ 的 Amcrest 或 Dahua 摄像头进行平移、俯仰或变焦。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - amcrest.goto_preset
  - amcrest.start_tour
  - amcrest.stop_tour
search: false
---

# PTZ 控制

通过此动作，您可以对 Amcrest 或 Dahua 摄像头进行平移、俯仰或变焦，前提是摄像头支持 <abbr title="pan, tilt, and zoom">PTZ</abbr>（平移、俯仰和变焦）。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

前提条件：您必须在 `configuration.yaml` 文件中至少配置了一个使用内置 [Amcrest](/home-assistant/integrations/amcrest/) 集成的摄像头。

要在自动化或脚本中使用此动作：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Amcrest: PTZ control**。
6. 在 **实体** 中，选择您要控制的摄像头。
7. 在 **移动** 字段中，选择您希望摄像头移动的方向。
8. 可选：设置 **移动时间** 以控制移动持续的时间。
9. 选择 **保存**。

### UI 中的选项

- **`Movement`**：移动的方向。可以是 `zoom_in`、`zoom_out`、`up`、`down`、`left`、`right`、`right_up`、`right_down`、`left_up` 或 `left_down` 之一。
- **`Travel time`**：移动持续的时间，以小数秒为单位，范围为 0 到 1。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `amcrest.ptz_control`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: amcrest.ptz_control
  target:
    entity_id: camera.driveway
  data:
    movement: up
```

</details>

这会将 `camera.driveway` 摄像头向上平移。

### YAML 中的选项

- **`movement`**（`string`，必需）：移动的方向。可以是 `zoom_in`、`zoom_out`、`up`、`down`、`left`、`right`、`right_up`、`right_down`、`left_up` 或 `left_down` 之一。
- **`travel_time`**（`float`，可选，默认 `0.2`）：移动持续的时间，以小数秒为单位，范围为 0 到 1。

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

在 UI 中，此动作使用 **实体** 字段而不是目标。在那里，您可以选择一个摄像头。要使用设备、区域、楼层或标签作为目标，请选择动作上的三点菜单 [mdi:dots-vertical]，然后选择 **在 YAML 中编辑**。

## 了解更多

- 只有当您的 `configuration.yaml` 文件中至少配置了一个使用内置 [Amcrest](/home-assistant/integrations/amcrest/) 集成的摄像头时，**Amcrest: PTZ control** 才会出现在 UI 中。
- 如果您通过其他集成（例如 [ONVIF](/home-assistant/integrations/onvif/) 或第三方自定义集成）添加了 Amcrest 或 Dahua 摄像头，则 **Amcrest: PTZ control** 不可用。请改用该集成提供的 PTZ 动作。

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



- [转到预置位](/home-assistant/actions/amcrest.goto_preset/)：将 Amcrest 或 Dahua 摄像头移动到已配置的 PTZ 预置位。




- [开始巡航](/home-assistant/actions/amcrest.start_tour/)：在 Amcrest 或 Dahua 摄像头上启动云台、俯仰和变焦巡航。




- [停止巡航](/home-assistant/actions/amcrest.stop_tour/)：停止 Amcrest 或大华摄像头上的云台（PTZ）巡航。

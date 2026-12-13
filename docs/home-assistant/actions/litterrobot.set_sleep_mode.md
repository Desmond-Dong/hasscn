---
title: 设置睡眠模式
action: litterrobot.set_sleep_mode
domain: litterrobot
description: 设置 Litter-Robot 的睡眠模式和开始时间。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 设置睡眠模式

**Whisker: 设置睡眠模式** 动作可为 Litter-Robot 开启或关闭睡眠模式。当睡眠模式启用后，Litter-Robot 会从你选择的时间开始，在 8 小时内不执行自动清洁循环。

这便于在夜间或你在附近时让设备保持安静，而无需在 Whisker 应用中更改设置。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置睡眠模式：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你要设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在其他内容调用它们时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Whisker: 设置睡眠模式**。
6. 在 **目标** 下，选择要控制的 Litter-Robot 实体。
7. 开启或关闭 **启用**，并可选择设置 **开始时间**。
8. 选择 **保存**。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 vacuum 实体 运行动作。

- **实体**：一个特定的 vacuum 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 vacuum 实体。
- **区域**：某个房间或区域中的所有 vacuum 实体。
- **楼层**：某个楼层上的所有 vacuum 实体。
- **标签**：共享某个标签的所有 vacuum 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 vacuum 实体。

### UI 中的选项

- **`启用`**（必需）：是否应启用睡眠模式。
- **`开始时间`**（可选）：Litter-Robot 进入睡眠模式并阻止自动清洁循环 8 小时的时间。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `litterrobot.set_sleep_mode`。基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: litterrobot.set_sleep_mode
  target:
    entity_id: vacuum.litter_robot_litter_box
  data:
    enabled: true
    start_time: "22:30:00"
```

</details>

这会在晚上 10:30 启用睡眠模式。

### YAML 中的选项

- **`enabled`**（`boolean`，必需，默认 `true`）：是否应启用睡眠模式。
- **`start_time`**（`string`，可选）：Litter-Robot 进入睡眠模式并阻止自动清洁循环 8 小时的时间。请根据你的 Home Assistant 时区，使用 24 小时格式 `%H:%M:%S`，其中秒是可选的。例如，`22:30:00` 表示晚上 10:30。

## 须知

- 通过此动作进行睡眠模式调度目前仅限于 Litter-Robot 3。要更改 Litter-Robot 4 的睡眠时间表，请使用 Whisker 应用。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

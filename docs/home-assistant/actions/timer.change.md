---
title: 更改计时器
action: timer.change
domain: timer
description: 在正在运行的计时器上增加或减少时间。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - timer.start
  - timer.pause
  - timer.cancel
  - timer.finish
search: false
---

# 更改计时器

使用此动作（action）通过增加或减少时间来更改正在运行的计时器。当您想延长或缩短已经在倒计时的计时器时，此功能非常方便，例如在不重新启动的情况下为烹饪计时器增加几分钟。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化（automation）或脚本（script）中更改计时器：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要更改的计时器。
6. 在该目标显示的动作中，在 **Timer** 下，选择 **Change timer**。
7. 设置要增加或减少的 **Duration**。
8. 选择 **Save**。

### 用户界面中的选项

- **`Duration`**：要增加到正在运行的计时器或从中减去的时长，以秒数或 `HH:MM:SS` 格式表示。使用负值来减去时间。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `timer.change`。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: timer.change
  target:
    entity_id: timer.laundry
  data:
    duration: "00:01:00"
```

</details>

要减去时间，请使用负的时长：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: timer.change
  target:
    entity_id: timer.laundry
  data:
    duration: -60
```

</details>

### YAML 中的选项

- **`duration`**（`string`，必需）：要增加到正在运行的计时器或从中减去的时长，以秒数或 `HH:MM:SS` 格式表示。使用负值来减去时间。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 timer 实体 运行动作。

- **实体**：一个特定的 timer 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 timer 实体。
- **区域**：某个房间或区域中的所有 timer 实体。
- **楼层**：某个楼层上的所有 timer 实体。
- **标签**：共享某个标签的所有 timer 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 timer 实体。

## 须知

- 如果您将计时器延长到超过其当前时长，时长将增长以匹配新的剩余时间。当计时器完成或被取消时，它会重置为配置的时长。
- 计时器必须正在运行，此动作才能生效。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::













## 相关动作

探索相关动作：



- [启动计时器](/home-assistant/actions/timer.start/)：启动一个计时器，或以新的时长重新启动它。




- [暂停计时器](/home-assistant/actions/timer.pause/)：暂停正在运行的计时器，并保留剩余时间。




- [取消计时器](/home-assistant/actions/timer.cancel/)：取消正在运行或已暂停的计时器，且不触发完成事件。




- [完成计时器](/home-assistant/actions/timer.finish/)：提前结束正在运行或已暂停的计时器。

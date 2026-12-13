---
title: 关闭自动化
action: automation.turn_off
domain: automation
description: 禁用一个自动化。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - automation.turn_on
  - automation.toggle
search: false
---

# 关闭自动化

使用此动作来禁用一个自动化。当它处于关闭状态时，该自动化不再监听其 触发器，也不会运行。

默认情况下，该自动化当前正在运行的任何动作也会被停止。你可以通过关闭**停止动作**来让它们继续运行。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中禁用一个自动化：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果你正在设置一个新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他东西调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择你想要控制的对象。在**按目标**下（参见[目标](#targets)），选择你想要禁用的自动化。
6. 在该目标显示的动作中，选择**关闭自动化**。
7. _可选_：如果你希望已经在运行的动作执行完毕，请关闭**停止动作**。
8. 选择**保存**。

### 用户界面中的选项

- **`Stop actions`**（可选）：当前正在运行的动作是否被停止。默认开启。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `automation.turn_off`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: automation.turn_off
  target:
    entity_id: automation.away_lighting
```

</details>

这会禁用 `automation.away_lighting` 自动化，并停止它正在运行的任何内容。

要让正在运行的动作执行完毕，请将 `stop_actions` 设置为 `false`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: automation.turn_off
  target:
    entity_id: automation.away_lighting
  data:
    stop_actions: false
```

</details>

### YAML 中的选项

- **`stop_actions`**（`boolean`，可选，默认 `true`）：当前正在运行的动作是否被停止。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 automation 实体 运行动作。

- **实体**：一个特定的 automation 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 automation 实体。
- **区域**：某个房间或区域中的所有 automation 实体。
- **楼层**：某个楼层上的所有 automation 实体。
- **标签**：共享某个标签的所有 automation 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 automation 实体。

## 值得了解

- 已禁用的自动化仍会显示在你的自动化列表中，其设置也会保留。它只是不会运行。
- 停止正在运行的动作并不会撤销该自动化已经完成的事情。
- 如果只想暂时禁用一个自动化，可以在另一个自动化中将此动作与[打开自动化](/home-assistant/actions/automation.turn_on/)配合使用。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：看电影时暂停感应灯

禁用感应照明自动化，让灯光在观影期间保持原样。

- **触发器**：媒体播放器开始播放
  - **目标**：客厅
- **动作**：自动化：关闭自动化
  - **目标**：感应灯

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  - alias: "Pause the motion lights during a movie"
    triggers:
      - trigger: media_player.started_playing
        target:
          entity_id: media_player.living_room
    actions:
      - action: automation.turn_off
        target:
          entity_id: automation.motion_lights
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [开启自动化](/home-assistant/actions/automation.turn_on/)：启用一个自动化。




- [切换自动化](/home-assistant/actions/automation.toggle/)：启用或禁用自动化。

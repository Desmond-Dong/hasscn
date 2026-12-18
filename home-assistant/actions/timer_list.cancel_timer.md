> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 取消计时器

使用此动作可以在不触发“计时器已结束”触发器的情况下结束一个计时器。被取消的计时器会作为已归档项目保留在列表中。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

前提条件：必须有一个集成提供支持此动作的[计时器列表实体（entity）](/home-assistant/integrations/timer_list/index.md)。

1. 前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 对于新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器。
4. 在自动化的 **Then do** 部分或脚本的 **Sequence** 部分，选择 **Add action**。
5. 选择要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择该计时器列表。
6. 在该目标显示的动作中，选择 **Cancel timer**。
7. 输入 **Timer ID**。
8. 选择 **Save**。

### 界面中的选项

- **`Timer ID`**（必需）：目标列表中该计时器的 ID。可从 Create timer、Get timers 或计时器触发器中获取。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md) 和 [脚本](/home-assistant/docs/script/index.md)。

使用 `timer_list.cancel_timer` 作为 `action` 的值。将列表选择放在 `target` 下，将以下字段放在 `data` 下。

将 `timer_list.kitchen` 替换为你的集成提供的列表。将 `REPLACE_WITH_TIMER_ID` 替换为[获取计时器（Get timers）](/home-assistant/actions/timer_list.get_timers/index.md)返回的 ID。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: timer_list.cancel_timer
  target:
    entity_id: timer_list.kitchen
  data:
    timer_id: "REPLACE_WITH_TIMER_ID"
```

</details>

### YAML 中的选项

- **`timer_id`**（`string`，必需）：目标列表中该计时器的 ID。可从 Create timer、Get timers 或计时器触发器中获取。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 timer list 运行动作。

- **实体**：一个特定的 timer list，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 timer list。
- **区域**：某个房间或区域中的所有 timer list。
- **楼层**：某个楼层上的所有 timer list。
- **标签**：共享某个标签的所有 timer list。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，你可以排除某个区域中的一个 timer list。

## 了解更多

- 取消操作会触发[取消触发器](/home-assistant/triggers/timer_list.timer_cancelled/index.md)，而不是“计时器已结束”。要删除该项目，请使用[移除计时器（Remove timer）](/home-assistant/actions/timer_list.remove_timer/index.md)。
- 可用的动作取决于提供计时器列表的集成。
- 计时器 ID 必须存在于每个目标列表中。未知的 ID 会导致错误。已结束或已取消的计时器不会发生变化。

## 亲自试一试

准备好测试了吗？打开 [![Open Settings > Tools > Actions in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

这些示例需要由其他集成提供的计时器列表。请将实体 ID 替换为你自己的。计时器名称必须完全匹配；如果没有匹配的计时器，则跳过该项目动作。

### 自动化：离开家时取消厨房计时器

当你离开家时，取消所有处于活动状态和暂停状态的厨房计时器。将 `person.me` 替换为你的人员实体。YAML 会从响应中选取当前的计时器 ID，因此你无需提前保存它们。

- **触发器**：离开地理区域（Zone left）
  - **目标**：我（`person.me`）
  - **地理区域（Zone）**：家（`zone.home`）
- **动作**：获取计时器（Get timers）
  - **目标**：`timer_list.kitchen`
  - **状态**：活动（Active）、暂停（Paused）
- 对于返回的每个计时器，使用该项目的计时器 ID 执行 **Cancel timer**。

<details>
<summary>此自动化的 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Cancel kitchen timers when you leave home"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.me
      options:
        zone: zone.home
  actions:
    - action: timer_list.get_timers
      target:
        entity_id: timer_list.kitchen
      data:
        status:
          - active
          - paused
      response_variable: timers
    - repeat:
        for_each: "{{ timers['timer_list.kitchen']['timers'] }}"
        sequence:
          - action: timer_list.cancel_timer
            target:
              entity_id: timer_list.kitchen
            data:
              timer_id: "{{ repeat.item.timer_id }}"
```

</details>

</details>

### 自动化：烤箱关闭时取消烹饪计时器

当烤箱关闭时，取消名为 Cooking 的活动状态和暂停状态的计时器。这需要一个暴露开关的烤箱集成。YAML 会从响应中选取当前的计时器 ID，因此你无需提前保存它们。

- **触发器**：烤箱从 `on` 变为 `off`
- **动作**：获取计时器（Get timers）
  - **目标**：`timer_list.kitchen`
  - **状态**：活动（Active）、暂停（Paused）
- 对于返回的每个名为 `Cooking` 的计时器，使用该项目的计时器 ID 执行 **Cancel timer**。

<details>
<summary>此自动化的 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Cancel cooking timers when the oven turns off"
  triggers:
    - trigger: state
      entity_id: switch.oven
      from: "on"
      to: "off"
  actions:
    - action: timer_list.get_timers
      target:
        entity_id: timer_list.kitchen
      data:
        status:
          - active
          - paused
      response_variable: timers
    - repeat:
        for_each: >
          {{ timers['timer_list.kitchen']['timers']
             | selectattr('name', 'eq', 'Cooking') | list }}
        sequence:
          - action: timer_list.cancel_timer
            target:
              entity_id: timer_list.kitchen
            data:
              timer_id: "{{ repeat.item.timer_id }}"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

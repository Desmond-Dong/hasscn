> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 创建计时器

使用此动作在计时器列表上启动一个新的倒计时。你可以为计时器命名，并保留其 ID 以便后续动作使用。

此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

前提条件：必须有一个集成提供支持此动作的[计时器列表实体（entity）](/home-assistant/integrations/timer_list/index.md)。

1. 前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 对于新的自动化，在 **When** 部分添加一个触发器。脚本不需要触发器。
4. 在自动化的 **Then do** 部分或脚本的 **Sequence** 部分，选择 **Add action**。
5. 选择你要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择计时器列表。
6. 在该目标显示的动作中，选择 **Create timer**。
7. 设置 **Duration**，以及可选的 **Name**。
8. 选择 **Save**。

### 界面中的选项

- **`Duration`**（必需）：新计时器应运行多长时间。
- **`Name`**（可选）：计时器的可选名称。默认不设置名称。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md) 和 [脚本](/home-assistant/docs/script/index.md)。

使用 `timer_list.create_timer` 作为 `action` 的值。将列表选择放在 `target` 下，将以下字段放在 `data` 下。

将 `timer_list.kitchen` 替换为你的集成提供的列表。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: timer_list.create_timer
  target:
    entity_id: timer_list.kitchen
  data:
    duration: "00:05:00"
    name: "Tea"
  response_variable: new_timer
```

</details>

### YAML 中的选项

- **`duration`**（`[string, integer, map]`，必需）：新计时器应运行多长时间。有关可接受的格式，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/index.md)。
- **`name`**（`string`，可选）：计时器的可选名称。默认不设置名称。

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

## 动作响应数据

此动作可以返回数据。响应变量是可选的。如果设置了它，可以在同一自动化或脚本的后续步骤中使用这些数据。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/index.md#action-response-data)。

响应是一个以目标实体 ID 为键的映射。每个条目包含 `timer_id`，即新创建的计时器的 ID。

## 其他须知

- 计时器会立即启动。它不需要单独的启动动作。
- 可用的动作取决于提供计时器列表的集成。

## 亲自试一试

准备好测试了吗？打开 [![Open Settings > Tools > Actions in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

这些示例需要由其他集成提供的计时器列表。请将实体 ID 替换为你自己的。

### 自动化：水壶停止时启动泡茶计时器

当水壶关闭时，启动一个名为 Tea 的三分钟计时器。这需要一个提供开关的水壶集成。

- **触发器**：状态从 `on` 变为 `off`
  - **目标**：水壶（`switch.kettle`）
- **动作**：Create timer
  - **目标**：厨房计时器（`timer_list.kitchen`）
  - **Duration**：三分钟
  - **Name**：Tea

<details>
<summary>此自动化的 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Start a tea timer when the kettle stops"
  triggers:
    - trigger: state
      entity_id: switch.kettle
      from: "on"
      to: "off"
  actions:
    - action: timer_list.create_timer
      target:
        entity_id: timer_list.kitchen
      data:
        duration: "00:03:00"
        name: "Tea"
```

</details>

</details>

### 自动化：安排拉伸休息时间

在 15:00，在你的办公室计时器列表上启动一个名为 Stretching 的五分钟计时器。

- **触发器**：时间，15:00
- **动作**：Create timer
  - **目标**：办公室计时器（`timer_list.office`）
  - **Duration**：五分钟
  - **Name**：Stretching

<details>
<summary>此自动化的 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Start a stretching timer"
  triggers:
    - trigger: time
      at: "15:00:00"
  actions:
    - action: timer_list.create_timer
      target:
        entity_id: timer_list.office
      data:
        duration: "00:05:00"
        name: "Stretching"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 用吸尘器清扫区域

**用吸尘器清扫区域**动作会让你的吸尘器清扫一个或多个已映射的 Home Assistant 区域。

当家里只有部分区域需要打扫时可以使用它，比如晚饭后的厨房，或踩过泥泞鞋子后的走廊，而无需让机器人跑遍每个房间。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中使用此动作：

1. 前往 [![Open 设置 > 自动化与场景 in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开或创建一个自动化。
3. 添加一个动作并搜索 **用吸尘器清扫区域**。
4. 选择你的吸尘器实体（entity）。
5. 在 **区域** 中，选择一个或多个已映射的 Home Assistant 区域。
6. 保存自动化。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md) 和 [脚本](/home-assistant/docs/script/index.md)。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: vacuum.clean_area
  target:
    entity_id: vacuum.cleaner
  data:
    cleaning_area_id:
      - living_room
      - kitchen
```

</details>

这会让 `vacuum.cleaner` 前往清扫 `living_room` 和 `kitchen` 区域。

### YAML 中的选项

- **`target`**（`map`，必需）：要派往指定区域的吸尘器。
- **`cleaning_area_id`**（`list`，必需）：要清扫的区域。使用 Home Assistant 的区域 ID。

  要查找区域的 ID，请前往 **设置** > **区域、标签与地理位置区域**。在区域卡片上，选择编辑 \[mdi:edit] 按钮，然后查看 **区域 ID**。在旧版本 Home Assistant 中创建的区域，其 ID 可能是类似 `566619861ba442c19d31f5d20af2314c` 的形式，而不是区域名称。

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

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，你可以排除某个区域中的一个 vacuum 实体。

## 注意事项

- 你必须先在实体设置中将吸尘器的分区映射到 Home Assistant 区域。
- 如果没有出现映射或区域选择选项，说明你的吸尘器不支持此功能。

## 亲自试一试

准备好测试了吗？打开 [![Open Settings > Tools > Actions in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：晚饭后清扫厨房和餐厅

晚饭后，此自动化会检查是否还有人在厨房。如果房间无人，它只会让吸尘器清扫通常需要打扫的区域。

- **触发器**：时间：20:30
- **条件**：状态
  - **实体**：厨房占用传感器
  - **状态**：无人
- **动作**：用吸尘器清扫区域
  - **目标**：主吸尘器
  - **区域**：厨房、餐厅

<details>
<summary>餐后定向清洁的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "After dinner vacuum cleanup"
  triggers:
    - trigger: time
      at: "20:30:00"
  conditions:
    - condition: state
      entity_id: binary_sensor.kitchen_occupancy
      state: "off"
  actions:
    - action: vacuum.clean_area
      target:
        entity_id: vacuum.main_floor
      data:
        cleaning_area_id:
          - kitchen
          - dining_room
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

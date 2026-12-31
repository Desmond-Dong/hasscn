> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 清扫房间

**Shark IQ: 清扫房间** 动作会让 Shark IQ 扫地机器人清扫一个或多个特定房间，而不是清扫整个家。可用房间是您在 Shark Clean 应用中设置的房间。

如果您想要定点清扫，可以使用此动作。例如，创建一个自动化，在晚餐后只清扫厨房，而无需运行完整的清扫流程。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中清扫特定房间：

1. 前往 [![Open 设置 > 自动化与场景 in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Shark IQ: 清扫房间**。
6. 在 **目标** 下，选择要控制的扫地机器人实体。
7. 输入要清扫的 **房间**。
8. 选择 **保存**。

### UI 中的选项

- **`Rooms`**（必需）：要清扫的房间列表。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md) 和 [脚本](/home-assistant/docs/script/index.md)。

在 YAML 中，此动作写作 `sharkiq.clean_room`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: sharkiq.clean_room
  target:
    entity_id: vacuum.my_vacuum
  data:
    rooms:
      - "Entry"
      - "Living Room"
```

</details>

这会让 Shark IQ 扫地机器人 `vacuum.my_vacuum` 清扫玄关和客厅。

### YAML 中的选项

- **`rooms`**（`list`，必需）：要清扫的房间列表。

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

## 了解更多

- 每个房间名称的书写方式必须与 Shark Clean 应用中显示的完全一致。要查找 Home Assistant 能识别的名称，请查看您的 Shark 扫地机器人实体的 `Rooms` 属性，例如在[工具](/home-assistant/docs/tools/dev-tools/index.md)中查看。
- 如果您在 UI 中使用区域选择器，请将区域名称的格式设置为与扫地机器人 `Rooms` 属性中的名称一致。

## 亲自试一试

准备好测试了吗？打开 [![Open Settings > Tools > Actions in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：晚餐后清扫厨房和餐厅

创建一个自动化，在晚餐后让扫地机器人只清扫厨房和餐厅，跳过全屋清扫流程。

- **触发器**：时间：20:30
- **动作**：Shark IQ: 清扫房间
  - **目标**：厨房和餐厅

<details>
<summary>晚餐后清扫特定房间的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Clean kitchen and dining room after dinner"
  triggers:
  - trigger: time
    at: "20:30:00"
  actions:
  - action: sharkiq.clean_room
    target:
      entity_id: vacuum.shark_iq
    data:
      rooms:
        - "Kitchen"
        - "Dining Room"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

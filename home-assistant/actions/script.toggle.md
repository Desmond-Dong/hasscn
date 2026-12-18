> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 切换脚本

使用此动作在脚本的运行和停止状态之间切换。如果脚本未在运行，则启动它。如果正在运行，则停止它。

与[打开脚本](/home-assistant/actions/script.turn_on/index.md)一样，此动作不会等待脚本运行完成。

它最适合那些会一直运行直到被某些东西停止的脚本，例如循环切换彩虹颜色的脚本。这样的脚本不会自行结束，因此一次切换既能启动效果，也能结束它。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中切换脚本：

1. 前往 [![Open 设置 > 自动化与场景 in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器。它们在被其他东西调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您想要控制的对象。在**按目标**下（参见[目标](#targets)），选择您想要切换的脚本。
6. 在该目标显示的动作中，在**脚本**下，选择**切换脚本**。
7. 选择**保存**。

### UI 中的选项

除目标之外，此动作没有其他附加选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md) 和 [脚本](/home-assistant/docs/script/index.md)。

在 YAML 中，此动作写作 `script.toggle`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: script.toggle
  target:
    entity_id: script.rainbow_lights
```

</details>

如果 `script.rainbow_lights` 未在运行，这将启动它；如果正在运行，则停止它。由于该脚本会一直循环切换颜色直到被某些东西停止，因此同一个动作可以开启和关闭该效果。

### YAML 中的选项

除目标之外，此动作没有其他附加 YAML 选项。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 script 实体 运行动作。

- **实体**：一个特定的 script 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 script 实体。
- **区域**：某个房间或区域中的所有 script 实体。
- **楼层**：某个楼层上的所有 script 实体。
- **标签**：共享某个标签的所有 script 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，你可以排除某个区域中的一个 script 实体。

## 良好实践

- 此动作非常适合那些会重复运行直到您停止它们的脚本，一个控件即可启动和结束效果。
- 短脚本会在您能够切换关闭之前自行完成，因此切换它的行为与[打开脚本](/home-assistant/actions/script.turn_on/index.md)相同。
- 如果您需要特定的结果，请改用[打开脚本](/home-assistant/actions/script.turn_on/index.md)或[关闭脚本](/home-assistant/actions/script.turn_off/index.md)。
- 与[打开脚本](/home-assistant/actions/script.turn_on/index.md)不同，此动作无法向脚本传递变量。

## 亲自试一试

准备好测试了吗？打开 [![Open Settings > Tools > Actions in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：使用一个按钮启动和停止彩虹灯

让一个按钮启动彩虹效果，并在下一次按下时结束它。脚本会自行持续循环切换颜色，因此无需其他东西来关闭它。

- **触发器**：接收到事件
  - **目标**：客厅按钮
  - **事件类型**：单击
- **动作**：脚本：切换脚本
  - **目标**：彩虹灯

<details>
<summary>显示示例 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  - alias: "Toggle the rainbow lights with the living room button"
    triggers:
      - trigger: event.received
        target:
          entity_id: event.living_room_button
        options:
          event_type:
            - single_press
    actions:
      - action: script.toggle
        target:
          entity_id: script.rainbow_lights
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

## 相关动作

探索相关动作：

- [打开脚本](/home-assistant/actions/script.turn_on/index.md)：运行脚本中定义的一系列动作。

- [关闭脚本](/home-assistant/actions/script.turn_off/index.md)：停止正在运行的脚本。

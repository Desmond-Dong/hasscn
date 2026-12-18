> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 按下按钮

当某个集成提供按钮实体，并且你希望自动化替你按下它时，请使用此动作。这适用于重启设备、启动更新或执行其他一次性设备操作等任务。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中按下按钮：

1. 转到 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果要设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择要控制的对象。在 **按目标**（参见[目标](#targets)）下，选择要控制的区域、楼层、设备、标签或实体。
6. 从该目标显示的动作中，选择 **按下按钮**。
7. 选择 **保存**。

### 界面中的选项

此动作除目标外没有其他选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md) 和 [脚本](/home-assistant/docs/script/index.md)。

在 YAML 中，将此动作称为 `button.press`。基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: button.press
  target:
    entity_id: button.router_restart
```

</details>

这会按下 `button.router_restart`。

### YAML 中的选项

此动作除目标外没有其他 YAML 选项。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 button 实体 运行动作。

- **实体**：一个特定的 button 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 button 实体。
- **区域**：某个房间或区域中的所有 button 实体。
- **楼层**：某个楼层上的所有 button 实体。
- **标签**：共享某个标签的所有 button 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，你可以排除某个区域中的一个 button 实体。

## 注意事项

- 此动作仅适用于按钮实体。
- 如果按钮实体为 `unavailable`，则在实体再次可用之前，该动作无法运行。
- 按钮动作不接受额外字段。你只需选择目标。

## 亲自试一试

准备好测试了吗？打开 [![Open Settings > Tools > Actions in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：互联网断开时重启路由器

使用此自动化在互联网连接中断一段时间后按下重启按钮。

- **触发器**：状态变化
  - **实体**：互联网连接传感器
  - **变为**：关闭
  - **持续时间至少**：`00:10:00`
- **动作**：按下按钮
  - **目标**：路由器重启按钮

<details>
<summary>显示示例 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  - alias: "Restart the router when the internet has been down"
    triggers:
      - trigger: state
        entity_id: binary_sensor.internet_connection
        to: "off"
        for: "00:10:00"
    actions:
      - action: button.press
        target:
          entity_id: button.router_restart
```

</details>

</details>

### 自动化：在夜间运行固件更新

当设备提供更新按钮，并且你希望在安静时段运行它时，请使用此自动化。

- **触发器**：时间：03:00
- **条件**：状态
  - **实体**：花园控制器固件更新
  - **状态**：开启
- **动作**：按下按钮
  - **目标**：花园控制器更新按钮

<details>
<summary>显示示例 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  - alias: "Run the garden controller firmware update overnight"
    triggers:
      - trigger: time
        at: "03:00:00"
    conditions:
      - condition: state
        entity_id: update.garden_controller_firmware
        state: "on"
    actions:
      - action: button.press
        target:
          entity_id: button.garden_controller_update
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

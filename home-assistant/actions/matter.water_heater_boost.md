> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 热水器增压

使用此动作在 Matter 热水器上开启增压模式，持续指定时长。一个常见用途是提前加热更多的水，例如在大家早上起床洗澡之前。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中为热水器增压：

1. 前往 [![Open 设置 > 自动化与场景 in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要增压的热水器。
6. 在该目标显示的动作中，在 **Matter** 下，选择 **热水器增压**。
7. 设置增压的 **时长**。
8. 可选：开启 **紧急增压**，或为增压期间设置 **临时设定温度**。
9. 选择 **保存**。

### UI 中的选项

- **`Duration`**：增压运行的时长，以秒为单位。例如，输入 3600 表示一小时。
- **`Emergency boost`**（可选）：在增压期间尽快加热水。默认关闭。
- **`Temporary setpoint`**（可选）：增压期间使用的目标温度，单位为摄氏度。必须在 30 到 65 之间。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md) 和 [脚本](/home-assistant/docs/script/index.md)。

在 YAML 中，此动作引用为 `matter.water_heater_boost`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: matter.water_heater_boost
  target:
    entity_id: water_heater.hot_water
  data:
    duration: 3600
```

</details>

### YAML 中的选项

- **`duration`**（`integer`，必需）：增压运行的时长，以秒为单位。例如，3600 表示一小时。
- **`emergency_boost`**（`boolean`，可选，默认 `false`）：在增压期间尽快加热水。
- **`temporary_setpoint`**（`integer`，可选）：增压期间使用的目标温度，单位为摄氏度。必须在 30 到 65 之间。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 Matter water heater 运行动作。

- **实体**：一个特定的 Matter water heater，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 Matter water heater。
- **区域**：某个房间或区域中的所有 Matter water heater。
- **楼层**：某个楼层上的所有 Matter water heater。
- **标签**：共享某个标签的所有 Matter water heater。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，你可以排除某个区域中的一个 Matter water heater。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在早晨淋浴前加热热水

在家人起床前不久加热更多的水，以便有充足的热水备用。

- **触发器**：时间
  - **在时间**：`06:00`
- **动作**：Matter: 热水器增压
  - **目标**：热水
  - **时长**：`3600`

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Boost hot water in the morning"
  triggers:
    - trigger: time
      at: "06:00:00"
  actions:
    - action: matter.water_heater_boost
      target:
        entity_id: water_heater.hot_water
      data:
        duration: 3600
```

</details>

</details>

## 了解更多

- 增压模式会运行您设定的时长，然后自动停止。您无需手动关闭它。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

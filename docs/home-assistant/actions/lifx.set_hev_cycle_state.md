---
title: 设置 HEV 循环状态
action: lifx.set_hev_cycle_state
domain: lifx
description: 在 LIFX Clean 灯泡上启动或停止 HEV（Clean）循环。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - lifx.set_state
  - lifx.effect_pulse
search: false
---

# 设置 HEV 循环状态

**LIFX: 设置 HEV 循环状态**动作可控制 LIFX Clean 灯泡上的 HEV（高能可见光）LED。启动循环（也称为 Clean 循环）会让 HEV LED 在设定的时间内保持开启，然后将灯泡恢复到之前的状态。停止循环则会提前结束它。

只有 LIFX Clean 灯泡才配有 HEV LED。如果你将目标设为没有 HEV LED 的灯泡，Home Assistant 会返回错误，且该灯泡不会发生任何变化。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中启动或停止 Clean 循环：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **LIFX: 设置 HEV 循环状态**。
6. 选择你要控制的对象。在**按目标**下（参见[目标](#targets)），选择你的 LIFX Clean 灯泡所在的区域（例如浴室或厨房）。你也可以选择楼层、设备、特定实体或标签。
7. 打开**启用**以启动 Clean 循环，或关闭以停止循环。_可选_：设置**持续时间**来控制循环运行的时间。
8. 选择**保存**。

### 界面中的选项

- **`Enable`**（必需）：打开此项以启动 Clean 循环，或关闭以停止已在运行的循环。
- **`Duration`**（可选）：HEV LED 保持开启的时长，以秒为单位，范围为 0 到 86400（24 小时）。留空则让灯泡使用其自身配置的循环时长。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `lifx.set_hev_cycle_state`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lifx.set_hev_cycle_state
  target:
    entity_id: light.bathroom
  data:
    power: true
    duration: 7200
```

</details>

这会在浴室灯泡上启动一个两小时的 Clean 循环。

### YAML 中的选项

- **`power`**（`boolean`，必需）：设为 true 以启动 Clean 循环，或设为 false 以停止已在运行的循环。
- **`duration`**（`float`，可选）：HEV LED 保持开启的时长，以秒为单位，范围为 0 到 86400（24 小时）。留空则让灯泡使用其自身配置的循环时长。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 light 实体 运行动作。

- **实体**：一个特定的 light 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 light 实体。
- **区域**：某个房间或区域中的所有 light 实体。
- **楼层**：某个楼层上的所有 light 实体。
- **标签**：共享某个标签的所有 light 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 light 实体。

## 了解更多

- 只有 LIFX Clean 灯泡才配有 HEV LED。将目标设为任何其他 LIFX 灯泡都会返回“does not have HEV LEDs”错误。
- 如果你不填写**持续时间**，Home Assistant 会要求灯泡按其自身配置的时长运行。Home Assistant 不会自行应用时长，即使在界面中打开该字段时它显示为 7200 秒（两小时）。
- 持续时间以整秒发送给灯泡，因此带小数的值会被四舍五入。
- 每个 Clean 循环应至少连续运行两小时。例如凌晨 2:00 到 4:00 的夜间时段是不错的选择，因为那时房间里不太可能有人。
- 两小时适合靠近其清洁对象的灯，例如台灯。对于距离较远的灯，例如浴室水槽上方的吊灯，[LIFX 建议](https://support.lifx.com/hc/en-us/articles/14509275849623-Using-antibacterial-HEV-on-your-LIFX-Clean)在夜间运行循环或运行 8 小时。
- Home Assistant 会为每个配有 HEV LED 的灯泡创建一个 **Clean 循环**实体实体。它会告诉你当前是否有循环正在运行，这作为条件非常方便，可以避免启动第二个循环或停止一个从未运行的循环。
- **Clean 循环**实体每 10 秒刷新一次以降低网络流量，因此在启动或停止循环后，它可能需要一点时间才能更新。
- 停止循环会让灯泡恢复到循环开始前的颜色和亮度。如果你想将其设置为其他状态，请接着使用[设置状态](/home-assistant/actions/lifx.set_state/)动作。
- 此动作仅适用于 LIFX 集成提供的灯。目标中的其他灯不会受影响，如果你指定了非 LIFX 灯，Home Assistant 会记录警告而不是返回错误。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：夜间运行 Clean 循环

在凌晨 2:00 于浴室启动一个两小时的 Clean 循环。它会一直运行到凌晨 4:00，那时房间里不太可能有人。

- **触发器**：时间：02:00
- **动作**：LIFX: 设置 HEV 循环状态
  - **目标**：浴室灯（`light.bathroom`）
  - **启用**：开
  - **持续时间**：`7200` 秒

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Run a Clean cycle overnight"
  triggers:
    - trigger: time
      at: "02:00:00"
  actions:
    - action: lifx.set_hev_cycle_state
      target:
        entity_id: light.bathroom
      data:
        power: true
        duration: 7200
```

</details>

### 自动化：有人进入时停止 Clean 循环

如果在 Clean 循环运行期间，运动传感器检测到浴室中有人，则立即停止循环。**Clean 循环**实体被用作条件，因此自动化只会在循环确实正在运行时才执行操作。

- **触发器**：状态改变
  - **实体**：浴室运动传感器
  - **到**：已检测到
- **条件**：状态
  - **实体**：浴室 Clean 循环传感器
  - **状态**：开
- **动作**：LIFX: 设置 HEV 循环状态
  - **目标**：浴室灯（`light.bathroom`）
  - **启用**：关

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Stop the Clean cycle when someone walks in"
  triggers:
    - trigger: state
      entity_id: binary_sensor.bathroom_motion
      to: "on"
  conditions:
    - condition: state
      entity_id: binary_sensor.bathroom_clean_cycle
      state: "on"
  actions:
    - action: lifx.set_hev_cycle_state
      target:
        entity_id: light.bathroom
      data:
        power: false
```

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [设置状态](/home-assistant/actions/lifx.set_state/)：一步更改 LIFX 灯的颜色、亮度和电源状态。




- [脉冲效果](/home-assistant/actions/lifx.effect_pulse/)：通过切换到某种颜色再切回，在 LIFX 灯上运行闪烁效果。

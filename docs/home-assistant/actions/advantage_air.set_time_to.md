---
title: 设置定时时间
action: advantage_air.set_time_to
domain: advantage_air
description: 设置用于开启或关闭 Advantage Air 系统的倒计时定时器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 设置定时时间

使用此动作设置倒计时定时器，让您的 Advantage Air 系统在设定的分钟数后开启或关闭。您需要指定相关的定时器传感器实体，即“定时开启”（time to on）或“定时关闭”（time to off）传感器，并设置系统从现在起多少分钟后进行切换。

这在自动化中非常实用，例如，可以在所有人上床睡觉后的设定时间自动关闭空调。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置定时器：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在创建新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择一个“定时开启”或“定时关闭”传感器。
6. 在该目标显示的动作中，选择 **设置定时时间**。
7. 设置系统切换前的 **分钟数**。
8. 选择 **保存**。

### 用户界面中的选项

- **`Minutes`**（必需）：从现在起直到系统开启或关闭的分钟数。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `advantage_air.set_time_to`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: advantage_air.set_time_to
  target:
    entity_id: sensor.living_room_time_to_off
  data:
    minutes: 30
```

</details>

这将在 30 分钟后关闭系统。

### YAML 中的选项

- **`minutes`**（`integer`，必需）：从现在起直到系统开启或关闭的分钟数， 取值范围为 0 到 1440。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 sensor 实体 运行动作。

- **实体**：一个特定的 sensor 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 sensor 实体。
- **区域**：某个房间或区域中的所有 sensor 实体。
- **楼层**：某个楼层上的所有 sensor 实体。
- **标签**：共享某个标签的所有 sensor 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 sensor 实体。

## 了解更多

- 指定“定时开启”传感器以安排系统开启，或指定“定时关闭”传感器以安排系统关闭。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在所有人离开家 30 分钟后关闭 HVAC

当最后一个人离开家的地理位置区域（zone）时，将“定时关闭”定时器设置为 30 分钟。这为可能很快返回的人留出了短暂的缓冲时间，同时确保系统不会在无人的房子里无限期运行。

- **触发器**：状态改变
  - **实体**：Home
  - **到**：0
- **条件**：非
  - **条件**：状态
    - **实体**：My hvac thermostat
    - **状态**：Off
- **动作**：Advantage Air：设置定时时间
  - **实体 ID**：`sensor.myair_time_to_off`
  - **分钟数**：`30` 分钟

<details>
<summary>家中无人时关闭 HVAC 的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Set HVAC to turn off 30 minutes after everyone leaves"
  triggers:
    - trigger: state
      entity_id: zone.home
      to: "0"
  conditions:
    - condition: not
      conditions:
        - condition: state
          entity_id: climate.my_hvac
          state: "off"
  actions:
    - action: advantage_air.set_time_to
      data:
        entity_id: sensor.myair_time_to_off
        minutes: 30
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

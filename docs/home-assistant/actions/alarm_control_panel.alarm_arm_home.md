---
title: 在家布防警报
action: alarm_control_panel.alarm_arm_home
domain: alarm_control_panel
description: 以在家模式布防警报控制面板。如果您的警报面板需要密码，可以选择提供密码。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - alarm_control_panel.alarm_disarm
  - alarm_control_panel.alarm_arm_away
search: false
---

# 在家布防警报

**在家布防警报**（Arm alarm home）动作会以在家模式布防您的警报控制面板。这非常适合您在室内放松但仍希望周界保持警戒的情况。门窗保持监控，而室内运动传感器保持静默，因此您可以自由活动。

此动作适用于 Home Assistant 中任何支持在家模式的警报控制面板实体。如果警报已处于在家布防模式，调用此动作不会有任何效果。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中以在家模式布防警报：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您要控制的对象。在**按目标**下（参见[目标](#targets)），选择您的警报面板所在的区域（例如走廊或玄关）。您也可以选择楼层、设备、特定实体或标签。
6. 在该目标显示的动作中，选择**在家布防警报**。
7. _可选_：如果您的警报面板需要密码，请输入**密码**。
8. 选择**保存**。

### UI 中的选项

- **`Code`**（可选）：布防警报所需的密码。并非所有警报面板布防时都需要密码。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `alarm_control_panel.alarm_arm_home`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: alarm_control_panel.alarm_arm_home
  target:
    entity_id: alarm_control_panel.home_alarm
```

</details>

这会以在家模式布防 `alarm_control_panel.home_alarm`，无需密码。

如果您的警报面板需要密码，请将其包含在 `data` 部分中：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: alarm_control_panel.alarm_arm_home
  target:
    entity_id: alarm_control_panel.home_alarm
  data:
    code: "1234"
```

</details>

### YAML 中的选项

- **`code`**（`string`，可选）：布防警报所需的密码。并非所有警报面板布防时都需要密码。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 alarm_control_panel 实体 运行动作。

- **实体**：一个特定的 alarm_control_panel 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 alarm_control_panel 实体。
- **区域**：某个房间或区域中的所有 alarm_control_panel 实体。
- **楼层**：某个楼层上的所有 alarm_control_panel 实体。
- **标签**：共享某个标签的所有 alarm_control_panel 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 alarm_control_panel 实体。

## 了解更多

- **在家布防警报**动作适用于 Home Assistant 中任何支持在家模式的警报控制面板实体。
- 在家模式通常监控周界传感器（门窗），同时保持室内运动传感器不活动。这让您可以在室内自由活动而不会触发警报。
- 是否需要密码取决于您的警报面板及其配置。
- 离家时若要布防所有地理位置区域，请使用[离家布防警报](/home-assistant/actions/alarm_control_panel.alarm_arm_away/)。若要完全撤防警报，请使用[警报撤防](/home-assistant/actions/alarm_control_panel.alarm_disarm/)。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 动作：从仪表盘以在家模式布防

在您的仪表盘上设置一个快捷动作，这样您窝在沙发上时只需轻点一下即可布防周界。

- **动作**：在家布防警报
  - **目标**：Home alarm
  - **密码**：`1234`

<details>
<summary>带密码在家布防的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: alarm_control_panel.alarm_arm_home
  target:
    entity_id: alarm_control_panel.home_alarm
  data:
    code: "1234"
```

</details>

</details>

### 自动化：夜间到家时布防周界

当天黑后到家时，自动以在家模式布防警报。在您安顿下来享受夜晚时光的同时，门窗保持受保护状态。

- **触发器**：状态改变
  - **实体**：Paulus person
  - **到**：Home
- **条件**：太阳已落山
- **动作**：在家布防警报
  - **目标**：Home alarm
  - **密码**：`1234`

<details>
<summary>夜间到家时在家布防的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Arm home mode on nighttime arrival"
  triggers:
    - trigger: state
      entity_id: person.paulus
      to: home
  conditions:
    - condition: sun.is_set
  actions:
    - action: alarm_control_panel.alarm_arm_home
      target:
        entity_id: alarm_control_panel.home_alarm
      data:
        code: "1234"
```

</details>

</details>

### 自动化：每晚布防周界

每天晚上 10 点，以在家模式布防警报，让您在睡觉时周界保持安全。之后再搭配一个夜间模式自动化，可获得更严密的保护。

- **触发器**：时间：22:00
- **动作**：在家布防警报
  - **目标**：Home alarm
  - **密码**：`1234`

<details>
<summary>每晚布防周界的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Arm perimeter every evening"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: alarm_control_panel.alarm_arm_home
      target:
        entity_id: alarm_control_panel.home_alarm
      data:
        code: "1234"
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



- [撤防报警](/home-assistant/actions/alarm_control_panel.alarm_disarm/)：撤防报警控制面板。如果你的报警面板需要代码，可选择提供代码。




- [警报离家布防](/home-assistant/actions/alarm_control_panel.alarm_arm_away/)：将警报控制面板设为离家布防模式。如果您的警报面板需要密码，可以选择提供密码。

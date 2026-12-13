---
title: 警报离家布防
action: alarm_control_panel.alarm_arm_away
domain: alarm_control_panel
description: 将警报控制面板设为离家布防模式。如果您的警报面板需要密码，可以选择提供密码。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - alarm_control_panel.alarm_disarm
  - alarm_control_panel.alarm_arm_home
search: false
---

# 警报离家布防

**离家布防**动作会以离家模式布防您的警报控制面板。要出门上班？当您离开时，您的警报会自动全面锁定，在无人在家时保护所有地理位置区域。

此动作适用于 Home Assistant 中任何支持离家模式的警报控制面板 实体。如果警报已处于离家布防状态，则调用该动作不会执行任何操作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中以离家模式布防警报：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建**以新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器。它们在被其他内容调用时运行。
4. 在**则执行**部分，选择**添加动作**。
5. 选择您想要控制的对象。在**按目标**下（参见[目标](#targets)），选择您的警报面板所在的区域（例如走廊或玄关）。您也可以选择楼层、设备、特定实体或标签。
6. 从该目标显示的动作中，选择**离家布防**。
7. _可选_：如果您的警报面板需要代码，请输入**代码**。
8. 选择**保存**。

### UI 中的选项

- **`Code`**（可选）：The code to arm the alarm. Not every alarm panel requires a code for arming.

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，可通过 `alarm_control_panel.alarm_arm_away` 来引用此动作。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: alarm_control_panel.alarm_arm_away
  target:
    entity_id: alarm_control_panel.home_alarm
```

</details>

这会以离家模式布防 `alarm_control_panel.home_alarm`，且无需代码。

如果您的警报面板需要代码，请将其包含在 `data` 部分中：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: alarm_control_panel.alarm_arm_away
  target:
    entity_id: alarm_control_panel.home_alarm
  data:
    code: "1234"
```

</details>

### YAML 中的选项

- **`code`**（`string`，可选）：The code to arm the alarm. Not every alarm panel requires a code for arming.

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

## 温馨提示

- **离家布防**动作适用于 Home Assistant 中任何支持离家模式的警报控制面板 实体。
- 离家模式通常会激活所有传感器和地理位置区域，包括室内移动传感器。请在无人在家时使用此模式。
- 是否需要代码取决于您的警报面板及其配置。
- 返回家中时如需撤防警报，请使用[撤防警报](/home-assistant/actions/alarm_control_panel.alarm_disarm/)。若要在留在家中的情况下布防，请使用[在家布防](/home-assistant/actions/alarm_control_panel.alarm_arm_home/)。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 动作：使用代码以离家模式布防警报

使用 PIN 码以离家模式布防家庭警报。适合在出门前作为仪表盘磁贴上的快速动作使用。

- **动作**：离家布防
  - **目标**：家庭警报
  - **代码**：`1234`

<details>
<summary>使用密码外出布防的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: alarm_control_panel.alarm_arm_away
  target:
    entity_id: alarm_control_panel.home_alarm
  data:
    code: "1234"
```

</details>

</details>

### 自动化：所有人离开时布防警报

当最后一个人走出门时，以离家模式布防警报。这是一种确保您绝不会忘记设置警报的简单方法。

- **触发器**：地理位置区域占用已清空
  - **地理位置区域**：Home(`zone.home`)
- **动作**：离家布防
  - **目标**：家庭警报
  - **代码**：`1234`

<details>
<summary>所有人离开时布防的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Arm alarm when everyone leaves"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
  actions:
    - action: alarm_control_panel.alarm_arm_away
      target:
        entity_id: alarm_control_panel.home_alarm
      data:
        code: "1234"
```

</details>

</details>

### 自动化：每个工作日在设定时间离家布防

如果您每天在同一时间出门上班，可以在工作日早上 8:30 自动布防警报。

- **触发器**：时间：08:30
- **条件**：时间
  - **星期几**：星期一、星期二、星期三、星期四、星期五
- **条件**：未检测到地理位置区域占用
  - **地理位置区域**：Home
- **动作**：离家布防
  - **目标**：家庭警报
  - **代码**：`1234`

<details>
<summary>工作日定时布防的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Arm alarm on workday mornings"
  triggers:
    - trigger: time
      at: "08:30:00"
  conditions:
    - condition: time
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
    - condition: zone.occupancy_is_not_detected
      options:
        zone: zone.home
  actions:
    - action: alarm_control_panel.alarm_arm_away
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




- [在家布防警报](/home-assistant/actions/alarm_control_panel.alarm_arm_home/)：以在家模式布防警报控制面板。如果您的警报面板需要密码，可以选择提供密码。

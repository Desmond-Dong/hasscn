---
title: 撤防报警
action: alarm_control_panel.alarm_disarm
domain: alarm_control_panel
description: 撤防报警控制面板。如果你的报警面板需要代码，可选择提供代码。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - alarm_control_panel.alarm_arm_away
  - alarm_control_panel.alarm_arm_home
search: false
---

# 撤防报警

**撤防报警**动作会撤防你的报警控制面板。想象一下：漫长的一天结束后，你从前门走进来，报警器自动为你撤防。无需匆忙赶到键盘前，也无需手忙脚乱地输入代码。

此动作适用于 Home Assistant 中的任何报警控制面板 实体。如果报警已处于撤防状态，调用该动作不会产生任何效果。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中撤防报警：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化或脚本，或选择 **创建** 来新建一个。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。当其他对象调用它们时，它们才会运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 选择要控制的对象。在 **按目标**（参见[目标](#targets)）下，选择报警控制面板所在的区域（例如走廊或入口处）。你也可以选择楼层、设备、特定实体或标签。
6. 从该目标显示的动作中，选择 **撤防报警**。
7. _可选_：如果你的报警控制面板需要代码，请输入 **代码**。
8. 选择 **保存**。

### 界面中的选项

- **`Code`**（可选）：用于撤防报警的代码。并非每个报警控制面板都需要代码。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `alarm_control_panel.alarm_disarm`。基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: alarm_control_panel.alarm_disarm
  target:
    entity_id: alarm_control_panel.home_alarm
```

</details>

这会在没有代码的情况下撤防 `alarm_control_panel.home_alarm`。

如果你的报警控制面板需要代码，请将其包含在 `data` 部分中：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: alarm_control_panel.alarm_disarm
  target:
    entity_id: alarm_control_panel.home_alarm
  data:
    code: "1234"
```

</details>

### YAML 中的选项

- **`code`**（`string`，可选）：用于撤防报警的代码。并非每个报警控制面板都需要代码。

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

## 须知

- **撤防报警**动作适用于 Home Assistant 中的任何报警控制面板 实体。
- 如果报警已处于撤防状态，调用此动作不会产生任何效果。
- 是否需要代码取决于你的报警控制面板及其配置。有些面板始终需要代码，另一些则从不需要。
- 撤防后如需重新布防，请使用[离家布防](/home-assistant/actions/alarm_control_panel.alarm_arm_away/)或[在家布防](/home-assistant/actions/alarm_control_panel.alarm_arm_home/)。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 动作：使用代码撤防报警

使用 PIN 码撤防家庭报警。适合作为仪表盘上的快捷动作，或从脚本中调用。

- **动作**：撤防报警
  - **目标**：家庭报警
  - **代码**：`1234`

<details>
<summary>使用密码撤防的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: alarm_control_panel.alarm_disarm
  target:
    entity_id: alarm_control_panel.home_alarm
  data:
    code: "1234"
```

</details>

</details>

### 自动化：到家时撤防

当你驶入车道且手机报告你已到家时，自动撤防报警。再也不用赶在警报响起前冲向键盘。

- **触发器**：状态变化
  - **实体**：Paulus 人员
  - **到**：在家
- **动作**：撤防报警
  - **目标**：家庭报警
  - **代码**：`1234`

<details>
<summary>到家时撤防的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Disarm alarm on arrival"
  triggers:
    - trigger: state
      entity_id: person.paulus
      to: home
  actions:
    - action: alarm_control_panel.alarm_disarm
      target:
        entity_id: alarm_control_panel.home_alarm
      data:
        code: "1234"
```

</details>

</details>

### 自动化：工作日每天早上撤防

早上打开卧室门时，不会响起刺耳的警报，让你从容开始新的一天。在工作日早上 7 点自动撤防。

- **触发器**：时间：07:00
- **条件**：时间
  - **星期几**：星期一、星期二、星期三、星期四、星期五
- **动作**：撤防报警
  - **目标**：家庭报警
  - **代码**：`1234`

<details>
<summary>工作日早晨撤防的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Disarm alarm on weekday mornings"
  triggers:
    - trigger: time
      at: "07:00:00"
  conditions:
    - condition: time
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
  actions:
    - action: alarm_control_panel.alarm_disarm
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



- [警报离家布防](/home-assistant/actions/alarm_control_panel.alarm_arm_away/)：将警报控制面板设为离家布防模式。如果您的警报面板需要密码，可以选择提供密码。




- [在家布防警报](/home-assistant/actions/alarm_control_panel.alarm_arm_home/)：以在家模式布防警报控制面板。如果您的警报面板需要密码，可以选择提供密码。

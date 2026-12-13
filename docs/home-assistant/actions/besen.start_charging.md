---
title: 开始充电
action: besen.start_charging
domain: besen
description: 在稍后的时间开始充电、限时充电，或两者兼有。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - switch.turn_on
  - switch.turn_off
search: false
---

# 开始充电

**开始充电**动作可以在稍后的时间开始充电、限时充电，或两者兼有。充电桩的**充电**开关总是立即开始充电且没有时间限制。使用此动作，充电桩会在您选择的时间自动开始充电，例如在低谷电价开始时，并在时间到后自动停止。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中安排充电：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Besen: Start charging**。
6. 选择您要控制的对象。在**按目标**下（参见[目标](#targets)），选择充电桩的**充电**开关。
7. 可选：设置**开始**时间和**持续时间**。
8. 选择**保存**。

### UI 中的选项

- **`Start`**（可选）：充电桩何时开始充电，最多可提前 24 小时。留空则立即开始。
- **`Duration`**（可选）：充电桩在结束本次充电会话之前充电多长时间，以小时和分钟计。留空则不限制时间。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `besen.start_charging`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: besen.start_charging
  target:
    entity_id: switch.besen_charge
  data:
    start: "{{ (now() + timedelta(hours=2)).isoformat() }}"
    duration:
      hours: 3
```

</details>

这会使充电桩从现在起两小时后开始充电，并在那之后三小时停止。

### YAML 中的选项

- **`start`**（`datetime`，可选）：充电桩何时开始充电，最多可提前 24 小时。接受 `YYYY-MM-DD HH:MM:SS` 格式的日期和时间，或返回该格式的模板。不带 UTC 偏移量的时间 采用 Home Assistant 的时区。省略此项则立即开始。
- **`duration`**（`time`，可选）：充电桩在结束本次充电会话之前充电多长时间。接受带有 `hours` 和 `minutes` 键的时长对象。时长必须是整分钟数，且至少为 1 分钟。 省略此项则不限制时间。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 switch 实体 运行动作。

- **实体**：一个特定的 switch 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 switch 实体。
- **区域**：某个房间或区域中的所有 switch 实体。
- **楼层**：某个楼层上的所有 switch 实体。
- **标签**：共享某个标签的所有 switch 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 switch 实体。

## 了解更多

- 充电计划存储在充电桩上。充电桩一次只保存一个计划，您可以在车辆插入之前就安排充电。
- 在安排了开始时间的情况下，**充电**开关保持关闭，**充电消息**传感器显示**充电预约**。**计划开始**和**充电时间限制**传感器显示充电桩接受的内容。
- 要取消已安排的开始时间，请对**充电**开关使用[**关闭开关**](/home-assistant/actions/switch.turn_off/)动作。在安排了开始时间的情况下开关已经是关闭状态，因此仪表盘上的开关无法发送该命令。
- 在已安排开始时间或充电会话正在进行时，充电桩会拒绝新的开始请求。请先取消计划或停止会话。
- 仅设置**持续时间**时，充电会立即开始，因此车辆必须已插入。
- 充电会话使用**充电电流**数字实体设置的电流。
- 当开始时间不在未来、超过 24 小时之后，或充电桩拒绝请求时，该动作会失败并报错。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在低谷电价期间充电

每天晚上，安排在低谷电价开始时充电，并让充电桩在电价结束时停止。

- **触发器**：时间：20:00
- **动作**：Besen: Start charging
  - **目标**：充电桩的充电开关（`switch.besen_charge`）
  - **开始**：今天 23:30
  - **持续时间**：6 小时

<details>
<summary>低谷电价期间充电的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Charge the EV during the off-peak tariff"
  triggers:
    - trigger: time
      at: "20:00:00"
  actions:
    - action: besen.start_charging
      target:
        entity_id: switch.besen_charge
      data:
        start: "{{ today_at('23:30').isoformat() }}"
        duration:
          hours: 6
```

</details>

</details>

### 自动化：中午前后充电两小时

利用太阳能电池板发电最多的时段。每天中午开始充电，并让充电桩在两小时后停止。

- **触发器**：时间：12:00
- **动作**：Besen: Start charging
  - **目标**：充电桩的充电开关（`switch.besen_charge`）
  - **持续时间**：2 小时

<details>
<summary>中午前后充电两小时的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Charge the EV for two hours around midday"
  triggers:
    - trigger: time
      at: "12:00:00"
  actions:
    - action: besen.start_charging
      target:
        entity_id: switch.besen_charge
      data:
        duration:
          hours: 2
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



- [打开开关](/home-assistant/actions/switch.turn_on/)：打开一个开关。




- [关闭开关](/home-assistant/actions/switch.turn_off/)：关闭一个开关。

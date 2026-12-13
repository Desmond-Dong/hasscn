---
title: 进入地理位置区域
trigger: zone.entered
domain: zone
description: 当一个或多个人员或设备追踪器进入某个地理位置区域（zone）时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - zone.left
  - zone.occupancy_detected
search: false
---

# 进入地理位置区域

**进入地理位置区域**（Zone entered）触发器在人员或设备追踪器进入所选地理位置区域时触发。当有人到家、到达工作地点，或进入您用地理位置区域追踪的其他地点时，可用它来启动自动化。

当您指定多个人员或设备追踪器时，**触发时机**选项可控制自动化是针对每次到达都运行、仅在第一次到达时运行，还是仅在所有所选目标都进入该区域后运行。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**进入地理位置区域**。
5. 选择要监控的对象。在**按目标**下，选择一个或多个人员或设备追踪器。
6. 在**地理位置区域**下，选择要监控的地理位置区域。
7. 在**触发时机**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**。
8. 在**至少持续**下，您可以设置目标必须在区域内停留多长时间后触发器才触发。保持为零则立即触发。
9. 选择**保存**。

### 用户界面中的选项

- **`Zone`**（必需）：要触发所在的地理位置区域。
- **`Trigger when`**（可选）：选择**每个**表示任何所选目标每次进入该区域时都触发，**第一个**表示仅在第一个所选目标进入该区域时触发，或**全部**表示仅在所有所选目标都进入该区域后触发。默认为**每个**。
- **`For at least`**（可选）：目标必须在区域内停留多长时间后触发器才触发。默认为零，即立即触发。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，此触发器写作 `zone.entered`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: zone.entered
  target:
    entity_id: person.nina
  options:
    zone: zone.work
```

</details>

当 `person.nina` 进入 `zone.work` 时触发。

### YAML 中的选项

- **`zone`**（`string`，必需）：要触发所在的地理位置区域。
- **`behavior`**（`string`，可选，默认 `each`）：当指定了多个人员或设备追踪器时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：目标必须在区域内停留多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟、秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-trigger"></a>

## 触发器的目标

此触发器需要一个目标。目标是 Home Assistant 将要监控的人员或设备追踪器。

- **实体**：某个特定的人员或设备追踪器实体，例如 `person.nina` 或 `device_tracker.phone`。
- **设备**：属于某个设备的所有匹配的人员或设备追踪器实体。
- **区域**：某个房间或区域中的所有匹配的人员或设备追踪器实体。
- **楼层**：某个楼层上的所有匹配的人员或设备追踪器实体。
- **标签**：共享某个标签的所有匹配的人员或设备追踪器实体。

您也可以在一个触发器中选择不同的目标类型。

### 多个目标时的行为

当你的目标包含多个实体（或选择了包含多个实体的区域、楼层或标签）时，**触发时机**选项控制触发器如何响应：

- **每个**（默认）：只要任意一个目标实体发生状态变化，触发器就会触发。例如，如果你监控客厅里的三个移动传感器，当有人经过传感器 1 时，自动化就会触发。片刻之后，当他们经过传感器 2 时，它会再次触发。每一个单独的事件都会被计入。
- **首个**：触发器只在目标组中的第一次状态变化时触发，然后会一直等待，直到所有目标实体都不再处于该状态后才会再次触发。例如，如果你监控同样的三个移动传感器，当第一个传感器检测到移动（有人进入了房间）时，自动化就会触发。之后另外两个传感器的触发会被忽略，因此每次"有人走进来"事件你只会收到一条通知，而不是三条。
- **全部**：触发器只在组中最后一个目标实体触发之后才会触发，也就是说，此时所有实体都已处于预期状态。例如，如果你监控客厅、卧室和走廊的灯，只有当这三个灯全部关闭时，自动化才会触发。这对于"只有当楼层上的所有灯都关闭后才启动扫地机器人"之类的场景非常有用，这样你就能确定房间里确实没有人了。

## 温馨提示

- 此触发器使用人员和设备追踪器实体报告的 `in_zones` 属性。
- 如果所选人员或设备追踪器的状态为 `unknown` 或 `unavailable`，Home Assistant 不会将该状态视为进入地理位置区域。
- 若要在目标离开同一地理位置区域时做出反应，请使用[离开地理位置区域](/home-assistant/triggers/zone.left/)。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：Nina 到达工作地点时通知

当 Nina 进入工作地理位置区域时，此自动化会向您的手机发送通知。

- **触发器**：进入地理位置区域
  - **目标**：Nina（`person.nina`）
  - **地理位置区域**：Work（`zone.work`）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>到达工作地点通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when Nina arrives at work"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.nina
      options:
        zone: zone.work
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Nina arrived at work."
```

</details>

</details>

### 自动化：任何人到家时打开走廊灯

当日落后第一个所选人员进入家庭地理位置区域时，此自动化会打开走廊灯。

- **触发器**：进入地理位置区域
  - **目标**：Nina 和 Alex
  - **地理位置区域**：Home（`zone.home`）
  - **触发时机**：第一个
- **条件**：太阳位于地平线以下
- **动作**：打开灯
  - **目标**：走廊灯（`light.hallway`）

<details>
<summary>有人回家时打开走廊灯的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn on the hallway light when someone gets home"
  triggers:
    - trigger: zone.entered
      target:
        entity_id:
          - person.nina
          - person.alex
      options:
        zone: zone.home
        behavior: first
  conditions:
    - condition: sun
      after: sunset
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hallway
```

</details>

</details>

## 仍然没有解决？

要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 **未触发** 的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖，说明你正在使用的触发器以及期望发生的情况，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。
:::







## 相关触发器

探索相关触发器：



- [离开地理位置区域](/home-assistant/triggers/zone.left/)：当一个或多个人员或设备跟踪器离开某个地理位置区域（zone）时触发。




- [地理位置区域有人被检测到](/home-assistant/triggers/zone.occupancy_detected/)：当一个或多个地理位置区域变为有人时触发。

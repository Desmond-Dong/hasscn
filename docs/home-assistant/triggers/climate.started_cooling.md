---
title: 恒温器开始制冷
trigger: climate.started_cooling
domain: climate
description: 当一个或多个恒温器开始制冷时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - climate.started_heating
  - climate.started_drying
  - climate.hvac_mode_changed
search: false
---

# 恒温器开始制冷

**恒温器开始制冷**触发器在恒温器实体开始主动制冷后触发。此触发器监测的是 `hvac_action` 属性，而不是 HVAC 模式。恒温器可以被设置为**制冷**模式，但如果当前温度已达到目标温度，它可能仍处于空闲状态。只有当恒温器真正开始输出冷气时，触发器才会触发。

使用此触发器来响应主动制冷的开始，例如打开风扇来循环冷空气，或关闭窗帘遮挡热量。

当你针对多个恒温器时，**触发时机**选项控制触发器的触发方式。你可以让它在任意一个目标恒温器首次开始制冷时触发，也可以只在所有目标恒温器都已开始制冷后触发，或者在其中任意一个开始制冷时每次都触发。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用**恒温器开始制冷**：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个已有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择你要监测的对象。在**按目标**下（参见[目标](#targets)），选择恒温器所在的区域（例如卧室或客厅）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**恒温器开始制冷**。
6. 在**触发时机**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**首个**或**全部**，以控制针对多个恒温器时触发器的行为。
7. 在**至少持续**下，设置恒温器必须保持制冷状态多长时间后触发器才触发。保持为零则立即触发。
8. 选择**保存**。

### UI 中的选项

- **`Trigger when`**（可选）：当针对多个恒温器时，控制触发器的触发时机：

  - **每个**（默认）：任意一个目标恒温器开始制冷时都会触发。
  - **首个**：仅当组中第一个恒温器开始制冷时触发。
  - **全部**：仅在所有目标恒温器都开始制冷后触发。
- **`For at least`**：恒温器必须保持制冷状态多长时间后触发器才触发。默认为零（立即触发）。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，**恒温器开始制冷**写作 `climate.started_cooling`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: climate.started_cooling
  target:
    entity_id: climate.living_room
```

</details>

每当 `climate.living_room` 开始主动制冷时都会触发。

### YAML 中的选项

- **`behavior`**（`string`，可选，默认 `each`）：当针对多个恒温器时，控制触发器的触发时机：

  - `each`（默认）：任意一个目标恒温器开始制冷时都会触发。
  - `first`：仅当第一个恒温器开始制冷时触发。
  - `all`：仅在所有目标恒温器都开始制冷后触发。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：恒温器必须保持制冷状态多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:00:10` 表示仅在恒温器已制冷 10 秒后才触发，这有助于避免短暂制冷周期导致的误触发。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-trigger"></a>

## 触发器的目标

此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 climate 实体。

- **实体**：一个特定的 climate 实体，例如 `{{ target_example }}`。
- **设备**：属于某个设备的所有 climate 实体。
- **区域**：某个房间或区域中的所有 climate 实体。
- **楼层**：某个楼层上的所有 climate 实体。
- **标签**：共享某个标签的所有 climate 实体。

您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中一些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 climate 实体。

### 触发器变量

当触发器响应时，`trigger` 变量会标识使其响应的实体。当目标包含多个实体（例如设备、区域、楼层或标签）时，这非常有用。

以下触发器专用变量可用：

- `trigger.entity_id`：使触发器响应的实体的实体 ID。
- `trigger.from_state`：该实体的上一个状态对象。
- `trigger.to_state`：该实体的新状态对象。
- `trigger.for`：表示触发条件被满足时长的 Timedelta 对象（如适用）。

例如，在动作中使用 `{{ trigger.to_state.name }}`，以便在通知中包含使触发器响应的实体的名称。

`trigger` 变量描述的是使触发器响应的那个实体。它并不包含目标中的所有实体。

### 多个目标时的行为

当你的目标包含多个实体（或选择了包含多个实体的区域、楼层或标签）时，**触发时机**选项控制触发器如何响应：

- **每个**（默认）：只要任意一个目标实体发生状态变化，触发器就会触发。例如，如果你监控客厅里的三个移动传感器，当有人经过传感器 1 时，自动化就会触发。片刻之后，当他们经过传感器 2 时，它会再次触发。每一个单独的事件都会被计入。
- **首个**：触发器只在目标组中的第一次状态变化时触发，然后会一直等待，直到所有目标实体都不再处于该状态后才会再次触发。例如，如果你监控同样的三个移动传感器，当第一个传感器检测到移动（有人进入了房间）时，自动化就会触发。之后另外两个传感器的触发会被忽略，因此每次"有人走进来"事件你只会收到一条通知，而不是三条。
- **全部**：触发器只在组中最后一个目标实体触发之后才会触发，也就是说，此时所有实体都已处于预期状态。例如，如果你监控客厅、卧室和走廊的灯，只有当这三个灯全部关闭时，自动化才会触发。这对于"只有当楼层上的所有灯都关闭后才启动扫地机器人"之类的场景非常有用，这样你就能确定房间里确实没有人了。

## 了解更多

- 此触发器监测的是 `hvac_action` 属性，而不是 HVAC 模式。气候实体必须正在主动输出冷气，而不仅仅是被设置为制冷模式。
- 当 `hvac_action` 变为**制冷中**时，此触发器会触发。
- 使用此触发器来响应实际的制冷活动，而不仅仅是设备被设置为制冷模式。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当第一个恒温器开始制冷时关闭百叶窗

当客厅区域的第一个恒温器开始制冷并持续制冷至少 1 分钟时，关闭所有百叶窗以遮挡阳光，帮助空调更高效地工作。延迟可避免在短暂制冷周期期间关闭百叶窗，而在第一个恒温器上触发则可避免重复关闭百叶窗。

- **触发器**：恒温器开始制冷
  - **目标**：客厅区域
  - **触发时机**：首个
  - **至少持续**：1 分钟
- **动作**：关闭遮盖物

<details>
<summary>开始制冷时关闭百叶窗的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Close blinds when cooling"
  triggers:
    - trigger: climate.started_cooling
      target:
        area_id: living_room
      options:
        behavior: first
        for: "00:01:00"
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.living_room_blinds
```

</details>

</details>

### 自动化：当所有恒温器都在制冷时打开风扇

当所有标记为主气候控制的恒温器都开始制冷时，打开吊扇以帮助将冷空气分布到整个房屋。这会等到每个目标恒温器都开始制冷后才启动风扇。

- **触发器**：恒温器开始制冷
  - **目标**：主恒温器（按标签）
  - **触发时机**：全部
- **动作**：打开风扇

<details>
<summary>所有恒温器制冷时运行风扇的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Run fans when all thermostats cooling"
  triggers:
    - trigger: climate.started_cooling
      target:
        label_id: main_thermostats
      options:
        behavior: all
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.living_room_ceiling
      data:
        percentage: 50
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



- [恒温器开始制热](/home-assistant/triggers/climate.started_heating/)：当一个或多个恒温器开始制热时触发。




- [恒温器开始除湿](/home-assistant/triggers/climate.started_drying/)：当一个或多个恒温器开始除湿时触发。




- [恒温器模式改变](/home-assistant/triggers/climate.hvac_mode_changed/)：当一个或多个恒温器的模式发生改变时触发。

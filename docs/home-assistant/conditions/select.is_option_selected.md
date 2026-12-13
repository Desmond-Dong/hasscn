---
title: 下拉菜单选项被选中
condition: select.is_option_selected
domain: select
description: 测试一个或多个下拉菜单是否选中了特定选项。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 下拉菜单选项被选中

当某个下拉菜单实体当前被设置为特定选项时，**下拉菜单选项被选中**条件即通过。使用它可以根据下拉菜单的当前选择来控制自动化，例如仅在**房屋模式**设置为 "Home" 或 "Guest" 时运行某个例程。此条件既适用于集成提供的**Select**实体，也适用于您自己创建的**下拉菜单辅助元素**（"input_select"）。

当您定位多个下拉菜单时，**条件通过条件**选项控制检查结果的组合方式。您可以要求任意一个目标下拉菜单处于所选选项，也可以要求所有下拉菜单都处于所选选项。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用**下拉菜单选项被选中**：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**And if**部分，选择**添加条件**。
4. 选择要检查的内容。在**按目标**下（参见[目标](#targets)），选择要检查的下拉菜单实体。您也可以选择区域、设备或标签。
5. 从该目标显示的条件中，选择**下拉菜单选项被选中**。
6. 在**选项**下，选择一个或多个要检查的选项。仅显示目标下拉菜单上可用的选项。
7. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**，以控制定位多个下拉菜单时检查的行为。
8. 在**至少持续**下，设置下拉菜单必须处于所选选项多长时间后条件才通过。保持为零则立即通过。
9. 选择**保存**。

### 用户界面中的选项

- **`Option`**：要检查的一个或多个选项。仅显示目标下拉菜单上可用的选项。当下拉菜单被设置为任一所选选项时，条件通过。
- **`Condition passes if`**：当定位多个下拉菜单时，控制结果的组合方式。选择**任意**表示至少有一个目标下拉菜单处于所选选项即通过，或选择**全部**表示仅当所有目标下拉菜单都处于所选选项时才通过。默认为**任意**。
- **`For at least`**：下拉菜单必须持续处于所选选项多长时间后条件才通过。默认为零（立即通过）。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `select.is_option_selected`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: select.is_option_selected
  target:
    entity_id: select.living_room_soundbar_sound_mode
  options:
    option: "Movie"
```

</details>

当回音壁的声音模式设置为 "Movie" 时，此条件通过。

要检查多个选项中的任意一个：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: select.is_option_selected
  target:
    entity_id: select.living_room_soundbar_sound_mode
  options:
    option:
      - "Movie"
      - "Night"
```

</details>

### YAML 中的选项

- **`option`**（`[string, list]`，必需）：要检查的一个或多个选项。接受单个选项字符串或选项字符串列表。当下拉菜单被设置为所列选项中的任意一个时，条件通过。
- **`behavior`**（`string`，可选，默认 `any`）：当定位多个下拉菜单时，控制结果的组合方式。接受 `all` 或 `any`。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：下拉菜单必须持续处于所选选项多长时间后条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 dropdown entity or dropdown helper。

- **实体**：一个特定的 dropdown entity or dropdown helper，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 dropdown entity or dropdown helper。
- **区域**：某个房间或区域中的每个 dropdown entity or dropdown helper。
- **楼层**：某个楼层上的每个 dropdown entity or dropdown helper。
- **标签**：共享某个标签的每个 dropdown entity or dropdown helper。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 dropdown entity or dropdown helper。

### 多个目标时的行为

当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，**条件通过方式**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。
- **全部**：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。

## 了解更多

- 目标必须是 select 实体或 input select 下拉菜单辅助元素。
- 选项字符串必须与下拉菜单的选项完全匹配，包括大小写。用户界面允许您从可用选项中选择，以避免拼写错误。

- 处于 `unavailable` 或 `unknown` 状态的 Dropdowns 会被跳过。使用 **Any** 时，只要其他目标 dropdowns 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 dropdowns 都匹配，条件才通过。如果所有目标 dropdowns 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当回音壁切换到**Movie**模式时调暗灯光

一些媒体播放器将其声音模式作为 select 实体公开，例如 `select.living_room_soundbar_sound_mode`，其选项包括**Music**、**Movie**和**Night**。当有人开始看电影时，调暗灯光以营造影院氛围。

- **触发器**：下拉菜单选择已更改
  - **目标**：客厅回音壁声音模式
- **条件**：下拉菜单选项被选中
  - **目标**：客厅回音壁声音模式
  - **选项**：Movie
- **动作**：打开灯光

<details>
<summary>在 Movie 模式下调暗灯光的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Dim lights for Movie mode"
  triggers:
    - trigger: select.selection_changed
      target:
        entity_id: select.living_room_soundbar_sound_mode
  conditions:
    - condition: select.is_option_selected
      target:
        entity_id: select.living_room_soundbar_sound_mode
      options:
        option: "Movie"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.living_room
      data:
        brightness_pct: 20
```

</details>

</details>

## 仍然遇到问题？

要找出条件未通过的原因，可以在自动化编辑器中实时检查该条件，并查看本次运行的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些方法都没有帮助，Home Assistant 社区可以快速为你提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖并附上你正在使用的条件以及你期望的结果，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
当你用通俗的语言描述自己的需求时，像 ChatGPT 或 Claude 这样的 AI 助手也能解释条件，或为你推荐合适的条件。
:::

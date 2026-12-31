> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 下拉选择已更改

当下拉菜单（dropdown）实体 的所选选项发生更改时，**下拉选择已更改**触发器就会触发。当有人切换模式、场景、预设或任何其他您设置为下拉菜单的选项时，可以使用它来做出响应。此触发器既适用于集成提供的 **Select** 实体，也适用于您自己创建的 **下拉辅助元素**（"input_select"）。

此触发器在所选选项从一个有效选项更改为另一个有效选项时触发。若要仅在下拉菜单被设置为特定选项时运行，请将其与 [下拉选项被选中](/home-assistant/conditions/select.is_option_selected/index.md) 条件结合使用。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用 **下拉选择已更改**：

1. 前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择您要监控的对象。在 **By target** 下（参见 [Targets](#targets)），选择您要关注的下拉菜单实体。您也可以选择区域、设备或标签。
5. 从该目标显示的触发器中，选择 **Dropdown selection changed**。
6. 选择 **Save**。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。

当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/index.md#trigger-properties)。

在 YAML 中，此触发器写作 `select.selection_changed`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: select.selection_changed
  target:
    entity_id: select.washing_machine_program
```

</details>

每当洗衣机程序下拉菜单的所选选项发生更改时，此触发器都会触发。

<a id="targets"></a>
<a id="targets-of-the-trigger"></a>

## 触发器的目标

此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 dropdown entity or dropdown helper。

- **实体**：一个特定的 dropdown entity or dropdown helper，例如 `{{ target_example }}`。
- **设备**：属于某个设备的所有 dropdown entity or dropdown helper。
- **区域**：某个房间或区域中的所有 dropdown entity or dropdown helper。
- **楼层**：某个楼层上的所有 dropdown entity or dropdown helper。
- **标签**：共享某个标签的所有 dropdown entity or dropdown helper。

您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中一些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，您可以排除某个区域中的一个 dropdown entity or dropdown helper。

### 触发器变量

当触发器响应时，`trigger` 变量会标识使其响应的实体。当目标包含多个实体（例如设备、区域、楼层或标签）时，这非常有用。

以下触发器专用变量可用：

- `trigger.entity_id`：使触发器响应的实体的实体 ID。
- `trigger.from_state`：该实体的上一个状态对象。
- `trigger.to_state`：该实体的新状态对象。
- `trigger.for`：表示触发条件被满足时长的 Timedelta 对象（如适用）。

例如，在动作中使用 `{{ trigger.to_state.name }}`，以便在通知中包含使触发器响应的实体的名称。

`trigger` 变量描述的是使触发器响应的那个实体。它并不包含目标中的所有实体。

## 良好实践

- 至少拥有一个要监控的下拉菜单实体，可以是集成提供的 select 实体，也可以是下拉辅助元素（`input_select`）。
- 此触发器不会根据所选的选项进行过滤。若要仅在特定选项上运行，请添加 [下拉选项被选中](/home-assistant/conditions/select.is_option_selected/index.md) 条件，或使用带有 `to` 选项的 [状态更改触发器](/home-assistant/docs/automation/trigger/index.md#state-trigger)。
- 此触发器仅在两个有效选项之间切换时触发。当下拉菜单变为 `unknown` 或 `unavailable` 时，或从 `unknown` 或 `unavailable` 变为有效选项时，它不会触发。若要对这些情况做出响应，请使用 [状态更改触发器](/home-assistant/docs/automation/trigger/index.md#state-trigger)。

## 自己动手试试

准备好测试了吗？前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/index.md#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：播报回音壁的音效模式

一些媒体播放器将其音效模式公开为 select 实体，例如 `select.living_room_soundbar_sound_mode`，其选项包括 **Music**、**Movie** 和 **Night**。当音效模式发生更改时，在客厅扬声器上播报新模式，让每个人都知道回音壁的设置。

- **Trigger**: Dropdown selection changed
  - **Target**: Living room soundbar sound mode
- **Action**: Speak
  - **Target**: Living room speaker

<details>
<summary>播报声音模式的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Announce soundbar sound mode"
  triggers:
    - trigger: select.selection_changed
      target:
        entity_id: select.living_room_soundbar_sound_mode
  actions:
    - action: tts.speak
      target:
        entity_id: tts.home_assistant_cloud
      data:
        media_player_entity_id: media_player.living_room
        message: >-
          Soundbar sound mode set to
          {{ states('select.living_room_soundbar_sound_mode') }}.
```

</details>

</details>

## 仍然没有解决？

要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 **未触发** 的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖，说明你正在使用的触发器以及期望发生的情况，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。
:::

> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 月相变化

**月相变化**触发器在月亮进入新月相时触发，例如从盈凸月变为满月。Home Assistant 根据日期计算月相，因此该触发器不需要账户、不需要互联网连接，也不需要位置信息。

可以用它来让家中跟随农历月的节奏，例如在满月之夜发送通知、在每次新月时播放一个场景，或在上弦月时启动园艺例程。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open 设置 > 自动化与场景 in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**月相变化**。
5. 在**月相**下，保持**任意**以在每次月相变化时触发，或选择单一月相，仅在月亮进入该月相时触发。
6. 选择**保存**。

### 界面中的选项

- **`Phase`**：哪种月相变化会触发该触发器：

  - **任意**：每次月亮进入新月相时触发。这是默认值。
  - 特定月相，例如**满月**或**新月**：仅在月亮进入该月相时触发。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。

当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/index.md#trigger-properties)。

在 YAML 中，此触发器写作 `moon.phase_changed`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: moon.phase_changed
```

</details>

这会在每次月相变化时触发。要在单一月相时触发，请添加 `phase` 选项：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: moon.phase_changed
  options:
    phase: full_moon
```

</details>

### YAML 中的选项

- **`phase`**（`string`，可选，默认 `any`）：将触发器限制为单一月相。接受 `any`（每次月相变化）或 `new_moon`、`waxing_crescent`、`first_quarter`、`waxing_gibbous`、`full_moon`、`waning_gibbous`、`last_quarter`、`waning_crescent` 之一。

## 触发器变量

当触发器响应时，`trigger` 变量包含以下数据：

- `trigger.phase`：新月相，例如 `full_moon`。
- `trigger.previous_phase`：上一个月相，例如 `waxing_gibbous`。

此触发器不包含 `trigger.entity_id`、`trigger.from_state` 或 `trigger.to_state`。有关所有触发器都包含的数据，请参阅[模板中的触发器数据](/home-assistant/docs/automation/trigger-data/index.md#properties-of-all-triggers)。

## 需要了解的信息

- 此触发器不使用目标。它跟随月相变化，而月相在地球上任何地方都相同，因此不依赖于你的[家庭位置](/home-assistant/docs/configuration/basic/index.md)。
- 月相基于日期计算，因此该触发器最多每天触发一次，即月相变化时。
- 选择了特定月相时，触发器在月亮进入该月相的那一刻触发，而不是在月亮停留在该月相的整个期间触发。要检查月亮当前是否处于某个月相，请改用针对 `sensor.moon` 的[状态条件](/home-assistant/conditions/state/index.md)。

## 自己动手试试

准备好测试了吗？前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/index.md#viewing-the-traces-of-an-automation)。

对于此触发器，没有可以更改的目标实体。要测试它，请等待下一次月相变化，或者在构建自动化的其余部分时，临时切换到一个你可以控制的触发器。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：满月时运行场景

当月亮变满时，激活客厅中的月光场景。

- **触发器**：月相变化
  - **月相**：满月
- **动作**：激活场景
  - **目标**：满月场景

<details>
<summary>满月场景的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Full moon scene"
  triggers:
    - trigger: moon.phase_changed
      options:
        phase: full_moon
  actions:
    - action: scene.turn_on
      target:
        entity_id: scene.full_moon
```

</details>

</details>

## 仍然没有解决？

要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 **未触发** 的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖，说明你正在使用的触发器以及期望发生的情况，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。
:::

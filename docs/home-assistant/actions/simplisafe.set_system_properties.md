---
title: 设置系统属性
action: simplisafe.set_system_properties
domain: simplisafe
description: 为 SimpliSafe 系统设置一个或多个属性。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - simplisafe.set_pin
  - simplisafe.remove_pin
search: false
---

# 设置系统属性

**SimpliSafe: Set system properties**（设置系统属性）动作可更改 SimpliSafe 基站的设置，例如警报响起时长、布防进入和撤防延迟、门铃和语音提示音量，以及系统布防时基站指示灯是否亮起。

您只需提供想要更改的属性。未提供的属性将保持其当前值。这非常适合根据一天中的时间调整系统，例如白天使用较长的进入延迟，夜间使用较短的进入延迟。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中更改系统属性：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **SimpliSafe: Set system properties**。
6. 选择 **System**，然后设置您想要更改的属性。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`System`**（必需）：要设置属性的 SimpliSafe 系统。
- **`Alarm duration`**（可选）：警报触发后的持续时长（秒）（30 到 480）。
- **`Alarm volume`**（可选）：警报触发时的音量级别。可选 `off`、`low`、`medium` 或 `high`。
- **`Chime volume`**（可选）：门铃的音量级别。可选 `off`、`low`、`medium` 或 `high`。
- **`Entry delay away`**（可选）：在离家布防状态下进入时的触发延迟时长（秒）（30 到 255）。
- **`Entry delay home`**（可选）：在在家布防状态下进入时的触发延迟时长（秒）（0 到 255）。
- **`Exit delay away`**（可选）：在离家布防状态下离开时的触发延迟时长（秒）（45 到 255）。
- **`Exit delay home`**（可选）：在在家布防状态下离开时的触发延迟时长（秒）（0 到 255）。
- **`Light`**（可选）：系统布防时基站指示灯是否亮起。
- **`Voice prompt volume`**（可选）：语音提示的音量级别。可选 `off`、`low`、`medium` 或 `high`。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `simplisafe.set_system_properties`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: simplisafe.set_system_properties
  data:
    device_id: a1b2c3d4e5f6
    alarm_duration: 120
    chime_volume: "high"
```

</details>

这会将所选系统的警报时长设置为 120 秒，并将门铃音量设置为高。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要设置属性的 SimpliSafe 系统。
- **`alarm_duration`**（`integer`，可选）：警报触发后的持续时长（秒）（30 到 480）。
- **`alarm_volume`**（`string`，可选）：警报触发时的音量级别。可选 `off`、`low`、 `medium` 或 `high`。
- **`chime_volume`**（`string`，可选）：门铃的音量级别。可选 `off`、`low`、`medium` 或 `high`。
- **`entry_delay_away`**（`integer`，可选）：在离家布防状态下进入时的触发延迟时长（秒）（30 到 255）。
- **`entry_delay_home`**（`integer`，可选）：在在家布防状态下进入时的触发延迟时长（秒）（0 到 255）。
- **`exit_delay_away`**（`integer`，可选）：在离家布防状态下离开时的触发延迟时长（秒）（45 到 255）。
- **`exit_delay_home`**（`integer`，可选）：在在家布防状态下离开时的触发延迟时长（秒）（0 到 255）。
- **`light`**（`boolean`，可选，默认 `true`）：系统布防时基站指示灯是否亮起。
- **`voice_prompt_volume`**（`string`，可选）：语音提示的音量级别。可选 `off`、`low`、 `medium` 或 `high`。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [设置 PIN](/home-assistant/actions/simplisafe.set_pin/)：设置或更新 SimpliSafe PIN。




- [移除 PIN](/home-assistant/actions/simplisafe.remove_pin/)：通过标签或值移除 SimpliSafe PIN。

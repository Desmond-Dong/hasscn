---
title: Aux
action: ness_alarm.aux
domain: ness_alarm
description: 更改 Ness 报警面板上辅助输出的状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - ness_alarm.panic
search: false
---

# Aux

**Ness Alarm: Aux** 动作会更改 Ness 报警面板上辅助输出的状态。这需要 PCB 版本 7.8 或更高版本。

当您想通过 Home Assistant 驱动一个额外的输出时，这个功能非常实用，例如切换连接到面板某个辅助输出的门闸继电器或警笛。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中更改辅助输出：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Ness Alarm: Aux**。
6. 输入您要更改的 **Output ID**，并将 **State** 设置为开或关。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Output ID`**（必需）：您要更改的辅助输出。1 到 8 之间的数字。
- **`State`**（可选）：输出的开或关状态。当 P14xE 8E 启用时，打开会使输出按 P14(x+4)E 中设置的时间进行脉冲输出。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `ness_alarm.aux`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: ness_alarm.aux
  data:
    output_id: 1
```

</details>

这会打开辅助输出 1。

### YAML 中的选项

- **`output_id`**（`integer`，必需）：您要更改的辅助输出。1 到 8 之间的数字。
- **`state`**（`boolean`，可选，默认 `true`）：输出的开（`true`）或关（`false`）状态。当 P14xE 8E 启用时，打开 会使输出按 P14(x+4)E 中设置的时间进行脉冲输出。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：使用辅助元素切换辅助输出

当开关辅助元素打开时，打开面板上的辅助输出 1。

- **触发器**：状态改变
  - **实体**：门闸继电器辅助元素
  - **到**：开
- **动作**：Ness Alarm: Aux

<details>
<summary>切换辅助输出的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Drive Ness aux output"
  triggers:
    - trigger: state
      entity_id: input_boolean.gate_relay
      to: "on"
  actions:
    - action: ness_alarm.aux
      data:
        output_id: 1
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



- [紧急报警](/home-assistant/actions/ness_alarm.panic/)：在 Ness 报警面板上触发紧急报警。

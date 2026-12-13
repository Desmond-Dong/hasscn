---
title: 音量
action: hdmi_cec.volume
domain: hdmi_cec
description: 更改 HDMI-CEC 音频系统的音量或静音状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - hdmi_cec.power_on
  - hdmi_cec.standby
  - hdmi_cec.select_device
  - hdmi_cec.update
  - hdmi_cec.send_command
search: false
---

# 音量

**HDMI-CEC: 音量** 动作可更改 HDMI-CEC 音频系统（例如电视或 AV 接收器）的音量。你可以将音量调高或调低若干级，也可以将音频静音或取消静音。

你可以用它让仪表盘按钮或自动化控制音量，例如在门铃响起时自动降低音量。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中更改音量：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在被其他对象调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **HDMI-CEC: 音量**。
6. 设置 **调高** 或 **调低** 多少级，或选择一个 **静音** 选项。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示你选择区域、设备、实体或标签。

### UI 中的选项

- **`Up`**（可选）：将音量提高的级数。
- **`Down`**（可选）：将音量降低的级数。
- **`Mute`**（可选）：将音频系统静音、取消静音或切换静音状态。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，请将此动作称为 `hdmi_cec.volume`。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: hdmi_cec.volume
  data:
    down: 3
```

</details>

这会将音量降低三级。

### YAML 中的选项

- **`up`**（`integer`，可选）：将音量提高的级数。
- **`down`**（`integer`，可选）：将音量降低的级数。
- **`mute`**（`string`，可选）：将音频系统静音、取消静音或切换静音状态。取值为 `on`、`off` 或 `toggle` 之一。

## 须知

- 每次调用只使用一个选项。如果你需要执行多项操作，请组合使用多个单独的 **HDMI-CEC: 音量** 动作。
- 音频系统必须支持通过 CEC 控制音量，此动作才会生效。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：门铃响起时降低音量

当有人按门铃时，调低音量，以便你能听清对方说话。

- **触发器**：状态改变
  - **实体**：门铃传感器
  - **变为**：开启
- **动作**：HDMI-CEC: 音量

<details>
<summary>按下门铃时降低音量的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Lower volume on doorbell"
  triggers:
    - trigger: state
      entity_id: binary_sensor.doorbell
      to: "on"
  actions:
    - action: hdmi_cec.volume
      data:
        down: 5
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



- [开机](/home-assistant/actions/hdmi_cec.power_on/)：开启 HDMI-CEC 总线上所有支持此功能的设备。




- [待机](/home-assistant/actions/hdmi_cec.standby/)：将 HDMI-CEC 总线上所有支持此功能的设备置于待机状态。




- [选择设备](/home-assistant/actions/hdmi_cec.select_device/)：将某个 HDMI-CEC 设备设为活动信号源。




- [更新](/home-assistant/actions/hdmi_cec.update/)：从总线更新 HDMI-CEC 设备的状态。




- [发送命令](/home-assistant/actions/hdmi_cec.send_command/)：向 HDMI-CEC 总线发送一条原始 CEC 命令。

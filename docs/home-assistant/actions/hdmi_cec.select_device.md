---
title: 选择设备
action: hdmi_cec.select_device
domain: hdmi_cec
description: 将某个 HDMI-CEC 设备设为活动信号源。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - hdmi_cec.power_on
  - hdmi_cec.standby
  - hdmi_cec.update
  - hdmi_cec.send_command
  - hdmi_cec.volume
search: false
---

# 选择设备

**HDMI-CEC：选择设备** 动作会将某个 HDMI-CEC 设备设为活动信号源，从而让电视切换到对应的输入源。它相当于按遥控器上的输入按钮并选择例如你的媒体播放器或游戏主机，只是通过 CEC 实现。

你可以利用它在自动化中直接跳转到正确的输入源，例如在开始播放电影时把电视切换到你的流媒体盒子。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本切换到某个 HDMI-CEC 设备：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开已有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他对象调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **HDMI-CEC：选择设备**。
6. 输入你想要设为活动信号源的 **设备**。
7. 选择 **保存**。

此动作不支持目标（target）。在 UI 中，不会提示你选择区域、设备、实体或标签。

### UI 中的选项

- **`Device`**（必需）：要选择的设备。可使用实体 ID、物理地址或配置中的别名。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，请使用 `hdmi_cec.select_device` 引用此动作。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: hdmi_cec.select_device
  data:
    device: "Chromecast"
```

</details>

这会将你指定的设备设为电视上的活动信号源。

### YAML 中的选项

- **`device`**（`string`，必需）：The device to select. Use an entity ID, a physical address, or an alias from your configuration.

## 须知

- 你可以通过三种方式引用设备：使用 `hdmi_cec` 配置中的别名（`"Chromecast"`）、实体 ID（`"switch.hdmi_3"`）或物理地址（`"1.1.0.0"`）。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：电影之夜切换到流媒体盒子

当电影之夜开始时，将你的流媒体盒子设为活动信号源，让电视显示正确的输入源。

- **触发器**：状态改变
  - **实体**：电影之夜辅助元素
  - **变为**：开启
- **动作**：HDMI-CEC：选择设备

<details>
<summary>切换到设备的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Switch to streaming box"
  triggers:
    - trigger: state
      entity_id: input_boolean.movie_night
      to: "on"
  actions:
    - action: hdmi_cec.select_device
      data:
        device: "Chromecast"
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




- [更新](/home-assistant/actions/hdmi_cec.update/)：从总线更新 HDMI-CEC 设备的状态。




- [发送命令](/home-assistant/actions/hdmi_cec.send_command/)：向 HDMI-CEC 总线发送一条原始 CEC 命令。




- [音量](/home-assistant/actions/hdmi_cec.volume/)：更改 HDMI-CEC 音频系统的音量或静音状态。

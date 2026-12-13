---
title: 待机
action: hdmi_cec.standby
domain: hdmi_cec
description: 将 HDMI-CEC 总线上所有支持此功能的设备置于待机状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - hdmi_cec.power_on
  - hdmi_cec.select_device
  - hdmi_cec.update
  - hdmi_cec.send_command
  - hdmi_cec.volume
search: false
---

# 待机

**HDMI-CEC: 待机**动作会将 HDMI-CEC 总线上所有支持该功能的设备置于待机状态。它发送一条命令，您的电视、AV 功放和其他已连接的设备会共同响应。

这是[开机](/home-assistant/actions/hdmi_cec.power_on/)的天然对应操作。当您离开房间或准备睡觉时，可以用它一步关闭屏幕和音响系统。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中将 HDMI-CEC 设备置于待机状态：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当…时**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **HDMI-CEC: 待机**。
6. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

此动作在用户界面中没有其他选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `hdmi_cec.standby`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: hdmi_cec.standby
```

</details>

这会将所有支持该命令的 CEC 设备置于待机状态。

### YAML 中的选项

此动作在 YAML 中没有其他选项。

## 了解更多

- 只有支持 CEC 待机命令的设备才会响应。某些设备会忽略该命令，或者当它们仍是当前活动信号源时保持开启。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：所有人离家时进入待机

当最后一个人离开家时，将所有已连接的 CEC 设备置于待机状态。

- **触发器**：地理区域（zone）占用已清空
  - **地理区域**：Home (`zone.home`)
- **动作**：HDMI-CEC: 待机

<details>
<summary>离家时进入待机的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Standby when away"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
  actions:
    - action: hdmi_cec.standby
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




- [选择设备](/home-assistant/actions/hdmi_cec.select_device/)：将某个 HDMI-CEC 设备设为活动信号源。




- [更新](/home-assistant/actions/hdmi_cec.update/)：从总线更新 HDMI-CEC 设备的状态。




- [发送命令](/home-assistant/actions/hdmi_cec.send_command/)：向 HDMI-CEC 总线发送一条原始 CEC 命令。




- [音量](/home-assistant/actions/hdmi_cec.volume/)：更改 HDMI-CEC 音频系统的音量或静音状态。

---
title: 播放声音
action: alexa_devices.send_sound
domain: alexa_devices
description: 在设备上播放内置的 Alexa 声音之一。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - alexa_devices.send_text_command
  - alexa_devices.send_info_skill
search: false
---

# 播放声音

通过此动作，您可以在设备上播放内置的 Alexa 声音之一，例如门铃铃声、狗叫声或小号声。这是为您的自动化添加声音提醒的快捷方式。

可用声音来自 Amazon 的声音库。在用户界面中，您可以从列表中选择一个。如果您需要更多声音或更丰富的音频，请改用带有[高级标记](/home-assistant/integrations/alexa_devices/#notifications)的 notify 实体。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中使用此动作：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建**以新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Alexa Devices: Send sound**。
6. 选择应播放声音的设备。
7. 在 **Alexa Skill 声音文件**字段中，选择您要播放的声音。
8. 选择**保存**。

### 用户界面中的选项

- **`Device`**：应播放声音的 Alexa 设备。
- **`Alexa Skill sound file`**：要播放的声音，从内置 Alexa 声音列表中选择。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `alexa_devices.send_sound`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: alexa_devices.send_sound
  data:
    device_id: 037d79c1af96c67ba57ebcae560fb18e
    sound: amzn_sfx_doorbell_chime_01
```

</details>

这会在所选的 Alexa 设备上播放门铃铃声。

### YAML 中的选项

- **`device_id`**（`string`，必需）：应播放声音的 Alexa 设备的 ID。
- **`sound`**（`string`，必需）：要播放的声音的标识符，例如 `amzn_sfx_doorbell_chime_01`。用户界面会以友好名称列出可用声音。

## 了解更多

- 仅支持 Amazon 内置声音库中的声音。对于其他音频或语音，请使用带有[高级标记](/home-assistant/integrations/alexa_devices/#notifications)的 notify 实体。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：检测到移动时播放门铃声音

当前门的摄像头检测到移动时，在 Alexa 设备上播放门铃铃声。

- **触发器**：状态改变：前门移动传感器变为 _on_
- **动作**：Alexa Devices: Send sound

<details>
<summary>检测到移动时播放门铃声音的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Doorbell sound on front door motion"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door_motion
      to: "on"
  actions:
    - action: alexa_devices.send_sound
      data:
        device_id: 037d79c1af96c67ba57ebcae560fb18e
        sound: amzn_sfx_doorbell_chime_01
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



- [发送文本命令](/home-assistant/actions/alexa_devices.send_text_command/)：向 Alexa 设备发送文本命令，就像你亲口说出一样。




- [发送信息技能命令](/home-assistant/actions/alexa_devices.send_info_skill/)：运行 Alexa 内置的信息技能，例如日期、天气或笑话。

---
title: 发送信息技能命令
action: alexa_devices.send_info_skill
domain: alexa_devices
description: 运行 Alexa 内置的信息技能，例如日期、天气或笑话。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - alexa_devices.send_text_command
  - alexa_devices.send_sound
search: false
---

# 发送信息技能命令

通过此动作，您可以在设备上运行 Alexa 的内置信息技能之一。这些是 Alexa 可以给出的简短日常回复，例如日期、时间、天气预报、快讯简报或笑话。

在自动化中使用它，让设备在合适的时刻播报有用的信息，例如在晨间例程中播报天气概况。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中使用此动作：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create** 新建一个。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Alexa Devices: Send info skill command**。
6. 选择应运行该信息技能的设备。
7. 在 **Alexa info skill command** 字段中，选择您要运行的信息技能。
8. 选择 **Save**。

### 界面中的选项

- **`Device`**：应运行该信息技能的 Alexa 设备。
- **`Alexa info skill command`**：要运行的信息技能，例如日期、时间、天气、快讯简报或笑话。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `alexa_devices.send_info_skill`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: alexa_devices.send_info_skill
  data:
    device_id: 037d79c1af96c67ba57ebcae560fb18e
    info_skill: weather
```

</details>

这会让所选的 Alexa 设备播报天气预报。

### YAML 中的选项

- **`device_id`**（`string`，必需）：应运行该信息技能的 Alexa 设备的 ID。
- **`info_skill`**（`string`，必需）：要运行的信息技能，例如 `weather`、`date`、`time`、`flash_briefing` 或 `tell_joke`。界面会以友好的名称列出可用的信息技能。

## 了解更多

- 信息技能涵盖 Alexa 的内置日常回复，例如 `date`、`time`、`weather`、`traffic`、`national_news`、`flash_briefing`、`fun_fact` 和 `tell_joke`。
- 对于此集合之外的内容，请使用[发送文本命令](/home-assistant/actions/alexa_devices.send_text_command/)动作以文本形式发送请求。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在晨间例程中播报天气

让 Alexa 设备在您的晨间例程开始时播报天气预报。

- **触发器**：时间
  - **时间**：`07:00`
- **动作**：Alexa Devices: Send info skill command

<details>
<summary>晨间天气播报的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Read the weather in the morning"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: alexa_devices.send_info_skill
      data:
        device_id: 037d79c1af96c67ba57ebcae560fb18e
        info_skill: weather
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




- [播放声音](/home-assistant/actions/alexa_devices.send_sound/)：在设备上播放内置的 Alexa 声音之一。

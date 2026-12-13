---
title: 显示消息
action: lametric.message
domain: lametric
description: 在 LaMetric 设备上显示一条消息，可附带图标。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - lametric.chart
search: false
---

# 显示消息

**LaMetric: Display a message** 动作会在您的 LaMetric 设备上显示一条简短的文字消息。您可以为消息添加图标或动画，并同时播放声音。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中显示消息：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **LaMetric: Display a message**。
6. 选择要在其上显示消息的 LaMetric 设备。
7. 在 **消息** 字段中输入要显示的文字。
8. _可选_：添加图标、声音、声音重复次数、循环次数、图标类型和优先级。
9. 选择 **保存**。

### 用户界面中的选项

- **`Device`**：要在其上显示消息的 LaMetric 设备。
- **`Message`**：要显示的消息。
- **`Icon ID`**（可选）：要显示的图标或动画的 ID 编号。完整的图标列表及其 ID 请见 [developer.lametric.com/icons](https://developer.lametric.com/icons)。
- **`Sound`**（可选）：要播放的通知声音。完整列表请参见 [通知声音](/home-assistant/integrations/lametric/#notification-sounds)。
- **`Custom sound`**（可选）：用于替代内置声音播放的 MP3 文件：从您的媒体中选择一个，或输入其 URL。如果同时选择了声音，则在无法获取该文件时播放所选声音。
- **`Cycles`**（可选）：消息显示的次数。设置为 0 可让消息一直显示在屏幕上，直到被关闭。
- **`Icon type`**（可选）：要显示的图标类型，表示通知的性质。可选值为 none、info 或 alert。
- **`Priority`**（可选）：通知的优先级。当设备运行在屏幕保护模式或信息亭模式时，仅接受 critical（紧急）通知。可选值为 info、warning 或 critical。
- **`Repeat`**（可选）：随消息播放声音的次数。设置为 0 可持续播放，直到通知被关闭。不适用于从 URL 获取的声音。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `lametric.message`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lametric.message
  data:
    device_id: 1234567890abcdef1234567890abcdef
    message: "Hello there!"
```

</details>

这会在具有给定 ID 的 LaMetric 设备上显示文字 "Hello there!"。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要在其上显示消息的 LaMetric 设备的 ID。
- **`message`**（`string`，必需）：要显示的消息。
- **`icon`**（`string`，可选）：要显示的图标或动画的 ID 编号。完整的图标列表及其 ID 请见 [developer.lametric.com/icons](https://developer.lametric.com/icons)。
- **`sound`**（`string`，可选）：要播放的通知声音。完整列表请参见 [通知声音](/home-assistant/integrations/lametric/#notification-sounds)。
- **`sound_url`**（`string`，可选）：用于替代内置声音播放的 MP3 文件：可以是 Home Assistant 中某个文件的媒体源 ID，或该文件的 URL。如果同时设置了 `sound`，则在无法获取该文件时播放该声音。设备会自行获取文件，因此设备必须能够在网络上访问 Home Assistant 或该 URL。
- **`cycles`**（`integer`，可选，默认 `1`）：消息显示的次数。设置为 `0` 可让消息一直显示在屏幕上，直到被关闭。
- **`icon_type`**（`string`，可选，默认 `none`）：要显示的图标类型，表示通知的性质。可选值为 `none`、`info` 或 `alert`。
- **`priority`**（`string`，可选，默认 `info`）：通知的优先级。当设备运行在屏幕保护模式或信息亭模式时，仅接受 `critical`（紧急）通知。可选值为 `info`、`warning` 或 `critical`。
- **`repeat`**（`integer`，可选，默认 `1`）：随消息播放声音的次数。设置为 `0` 可持续播放，直到通知被关闭。不适用于从 URL 获取的声音。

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



- [显示图表](/home-assistant/actions/lametric.chart/)：在 LaMetric 设备上显示由一组数值数据点组成的图表。

---
title: 播放 RTTTL 音调
action: smlight.play_rtttl
domain: smlight
description: 在 SMLIGHT Ultima 设备的内置蜂鸣器上播放铃声文本传输语言（RTTTL）音调。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
since: 2026.6
search: false
---

# 播放 RTTTL 音调

通过此动作，您可以使用 <abbr title="Ring Tone Text Transfer Language">RTTTL</abbr>（一种用于编码简单曲调的紧凑文本格式）在 SMLIGHT Ultima 设备的内置蜂鸣器上播放旋律。如果您想进一步了解该格式，请参阅[铃声文本传输语言](https://en.wikipedia.org/wiki/Ring_Tone_Text_Transfer_Language)。您可以使用 [RTTTL Player](https://1j01.github.io/rtttl.js/) 查找并预览示例音调。

您可以用它为自动化添加声音通知，例如有人到家时的门铃声，或传感器触发时的警报声。

如果您的源音调是完整的 RTTTL 字符串，例如 `Doorbell:d=4,o=5,b=100:e,c`，请按如下方式将其拆分到动作的各个字段中：将 `duration` 设置为 `4`，`octave` 设置为 `5`，`bpm` 设置为 `100`，并将 `notes` 设置为 `"e,c"`。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中播放音调：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **SMLIGHT SLZB: Play RTTTL tone**。
6. 选择要在其上播放音调的 SMLIGHT Ultima 设备。
7. 将**音符**字段设置为要播放的音符序列，并设置默认的**八度**。
8. _可选_：设置**时值**和 **BPM** 以控制默认音符长度和节奏。
9. 选择**保存**。

### UI 中的选项

- **`Device`**：要在其上播放音调的 SMLIGHT Ultima 设备。支持的型号包括 SLZB-Ultima3 和 SLZB-Ultima4。
- **`Duration`**（可选）：所有未单独指定时值的音符共用的默认音符时值。有效值为 1、2、4、8、16 和 32。
- **`Octave`**：未单独指定八度的音符使用的默认八度。有效值为 4 到 7。
- **`BPM`**（可选）：音调的节奏，以每分钟节拍数表示。
- **`Notes`**：RTTTL 格式的音符序列，例如 `8d,8d#,8e,c6`。前导数字为该音符单独设置时值。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `smlight.play_rtttl`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: smlight.play_rtttl
  data:
    device_id: 1234567890abcdef1234567890abcdef
    octave: 5
    notes: "8e,c"
```

</details>

这会在具有给定 ID 的 SMLIGHT Ultima 设备上播放一段简短的双音符音调。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要在其上播放音调的 SMLIGHT Ultima 设备的 ID。支持的型号包括 SLZB-Ultima3 和 SLZB-Ultima4。
- **`duration`**（`integer`，可选，默认 `4`）：应用于所有未单独指定时值的音符的默认音符时值。有效值为 `1`、`2`、`4`、`8`、`16` 和 `32`。
- **`octave`**（`integer`，必需）：未单独指定八度的音符使用的默认八度。有效值为 `4` 到 `7`。
- **`bpm`**（`integer`，可选，默认 `63`）：音调的节奏，以每分钟节拍数表示。
- **`notes`**（`string`，必需）：RTTTL 格式的音符序列，例如 `8d,8d#,8e,c6`。前导数字为单个音符设置时值，因此 `8d` 表示一个八分音符。没有前导数字的音符使用 `duration` 中设置的值。

## 了解更多

- 只有 SMLIGHT Ultima 设备（例如 SLZB-Ultima3 和 SLZB-Ultima4）具有内置蜂鸣器。此动作对其他 SLZB 型号无效。
- 您可以在自动化中使用 RTTTL 音调之前，通过 [RTTTL Player](https://1j01.github.io/rtttl.js/) 进行预览。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：前门打开时播放门铃声

当前门传感器检测到门打开时，播放叮咚门铃声。

- **触发器**：状态改变：前门传感器变为 _on_
- **动作**：SMLIGHT SLZB: Play RTTTL tone
  - **设备**：SLZB-Ultima3
  - **八度**：5
  - **BPM**：100
  - **音符**：`8e,c`

<details>
<summary>开门时门铃响铃的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Play chime when front door opens"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
  actions:
    - action: smlight.play_rtttl
      data:
        device_id: 1234567890abcdef1234567890abcdef
        duration: 4
        octave: 5
        bpm: 100
        notes: "8e,c"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

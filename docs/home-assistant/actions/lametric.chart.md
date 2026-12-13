---
title: 显示图表
action: lametric.chart
domain: lametric
description: 在 LaMetric 设备上显示由一组数值数据点组成的图表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - lametric.message
search: false
---

# 显示图表

**LaMetric: 显示图表**动作将一组数字绘制为 LaMetric 设备上的一个小图表。它非常适合一目了然地展示趋势，例如最近的能耗、温度，或家中的任何其他数值。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中显示图表：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **LaMetric: 显示图表**。
6. 选择要在其上显示图表的 LaMetric 设备。
7. 在**数据**字段中输入要绘制的数据点。
8. _可选_：设置声音、声音重复次数、循环次数、图标类型和优先级。
9. 选择**保存**。

### 用户界面中的选项

- **`Device`**：要在其上显示图表的 LaMetric 设备。
- **`Data`**：要绘制的数据点列表，以数字表示。例如，`[1, 2, 3, 2, 1]`。
- **`Sound`**（可选）：要播放的通知声音。完整列表请参见[通知声音](/home-assistant/integrations/lametric/#notification-sounds)。
- **`Custom sound`**（可选）：用于替代内置声音播放的 MP3 文件：从您的媒体中选择一个，或输入其 URL。当同时选择了声音时，在无法获取该文件时会播放所选声音。
- **`Cycles`**（可选）：图表显示的次数。设置为 0 可使其一直显示在屏幕上，直到被关闭。
- **`Repeat`**（可选）：图表伴随声音播放的次数。设置为 0 可持续播放，直到通知被关闭。不适用于从 URL 获取的声音。
- **`Icon type`**（可选）：要显示的图标类型，用于指示通知的性质。可选 none、info 或 alert。
- **`Priority`**（可选）：通知的优先级。当设备以屏幕保护或 kiosk 模式运行时，仅接受 critical 通知。可选 info、warning 或 critical。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `lametric.chart`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lametric.chart
  data:
    device_id: 1234567890abcdef1234567890abcdef
    data: [1, 2, 3, 2, 1]
```

</details>

这将在具有给定 ID 的 LaMetric 设备上绘制一个包含五个数据点的图表。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要在其上显示图表的 LaMetric 设备的 ID。
- **`data`**（`list`，必需）：要绘制的数据点列表，以数字表示。例如，`[1, 2, 3, 2, 1]`。
- **`sound`**（`string`，可选）：要播放的通知声音。完整列表请参见[通知声音](/home-assistant/integrations/lametric/#notification-sounds)。
- **`sound_url`**（`string`，可选）：用于替代内置声音播放的 MP3 文件：Home Assistant 中文件的媒体源 ID，或该文件的 URL。当同时设置了 `sound` 时，在无法获取该文件时会播放该声音。设备会自行获取该文件，因此它必须能够在网络上访问 Home Assistant 或该 URL。
- **`cycles`**（`integer`，可选，默认 `1`）：图表显示的次数。设置为 `0` 可使其一直显示在屏幕上，直到被关闭。
- **`repeat`**（`integer`，可选，默认 `1`）：图表伴随声音播放的次数。设置为 `0` 可持续播放，直到通知被关闭。不适用于从 URL 获取的声音。
- **`icon_type`**（`string`，可选，默认 `none`）：要显示的图标类型，用于指示通知的性质。可选 `none`、`info` 或 `alert`。
- **`priority`**（`string`，可选，默认 `info`）：通知的优先级。当设备以屏幕保护或 kiosk 模式运行时，仅接受 `critical` 通知。可选 `info`、`warning` 或 `critical`。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：每 10 分钟显示一次温度图表

按计划在 LaMetric 设备上绘制最近几次温度读数。

- **触发器**：时间模式：每 10 分钟
- **动作**：LaMetric: 显示图表
  - **设备**：LaMetric TIME
  - **数据**：`[18, 19, 20, 21, 20, 19]`
  - **优先级**：info

<details>
<summary>温度图表的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Show temperature chart on LaMetric"
  triggers:
    - trigger: time_pattern
      minutes: "/10"
  actions:
    - action: lametric.chart
      data:
        device_id: 1234567890abcdef1234567890abcdef
        data: [18, 19, 20, 21, 20, 19]
        priority: info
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



- [显示消息](/home-assistant/actions/lametric.message/)：在 LaMetric 设备上显示一条消息，可附带图标。

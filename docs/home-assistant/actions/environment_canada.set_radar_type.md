---
title: 设置雷达类型
action: environment_canada.set_radar_type
domain: environment_canada
description: 设置 Environment Canada 雷达摄像头显示的雷达图像类型。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - environment_canada.get_alerts
  - environment_canada.get_forecasts
  - environment_canada.get_precipitation_forecast
search: false
---

# 设置雷达类型

使用此动作设置 Environment Canada 雷达摄像头获取的雷达图像类型。默认情况下，摄像头在 4 月 1 日至 11 月 30 日显示降雨雷达，在 12 月 1 日至 3 月 31 日显示降雪雷达。通过此动作，你可以自行切换图层，例如在提前到来的寒潮期间显示降雪雷达。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化（automation）或脚本（script）设置雷达类型：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你要创建新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择你要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择你要更改的雷达摄像头。
6. 在该目标显示的动作中，在 **Environment Canada** 下，选择 **Set radar type**。
7. 选择你希望摄像头显示的 **Radar type**。
8. 选择 **Save**。

### 用户界面中的选项

- **`Radar type`**（必需）：要显示的雷达图层。可选 Auto、Rain、Snow 或 Precipitation 类型。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `environment_canada.set_radar_type`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: environment_canada.set_radar_type
  target:
    entity_id: camera.home_radar
  data:
    radar_type: Rain
```

</details>

这会将 `camera.home_radar` 设置为显示降雨雷达图层。

### YAML 中的选项

- **`radar_type`**（`string`，必需）：要显示的雷达图层。可选 Auto、Rain、Snow 或 Precipitation 类型。 设置为 Auto 时，摄像头会根据一年中的时间自动选择降雨或降雪。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 camera 实体 运行动作。

- **实体**：一个特定的 camera 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 camera 实体。
- **区域**：某个房间或区域中的所有 camera 实体。
- **楼层**：某个楼层上的所有 camera 实体。
- **标签**：共享某个标签的所有 camera 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 camera 实体。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：天气变冷时切换到降雪雷达

当室外温度降至冰点以下时，将雷达摄像头切换为显示降雪图层。

- **触发器**：数值状态越过阈值
  - **实体（entity）**：Home temperature
  - **低于**：`0`
- **动作**：Environment Canada: Set radar type
  - **目标**：Home radar
  - **Radar type**：Snow

<details>
<summary>切换到降雪雷达的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Snow radar when it freezes"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.home_temperature
      below: 0
  actions:
    - action: environment_canada.set_radar_type
      target:
        entity_id: camera.home_radar
      data:
        radar_type: Snow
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



- [获取预警](/home-assistant/actions/environment_canada.get_alerts/)：获取某个 Environment Canada 位置的当前天气预警。




- [获取天气预报](/home-assistant/actions/environment_canada.get_forecasts/)：从 Environment Canada 获取原始的每日和每小时天气预报数据。




- [获取降水预报](/home-assistant/actions/environment_canada.get_precipitation_forecast/)：检索某个 Environment Canada 位置的降水预报序列。

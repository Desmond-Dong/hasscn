---
title: 更新时间段
action: growatt_server.update_time_segment
domain: growatt_server
description: 为受支持的 MIN 逆变器配置电池时间段。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - growatt_server.read_time_segments
search: false
---

# 更新时间段

**Growatt Server: 更新时间段**动作可配置受支持 MIN 逆变器上九个时间段中的一个。每个时间段由电池运行模式、时间范围和启用状态组成，因此您可以自动化设置电池何时充电、放电或优先为家庭负载供电。

:::important
此动作会更改逆变器的时间段（time-of-use）调度计划。不正确的设置可能会影响电池的充放电方式以及您的能源费用。在进行更改之前，请确保您了解自己的电价方案。
:::

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中更新时间段：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Growatt Server: 更新时间段**。
6. 选择**设备**，然后设置您想要的时间段值。
7. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Device`**（必需）：要更新的 Growatt MIN 逆变器。
- **`Segment ID`**（必需）：要配置的时间段（1 到 9）。
- **`Battery mode`**（必需）：此时间段的能量优先模式。可选 `load_first`（优先使用太阳能或电池为家庭供电）、`battery_first`（优先使用太阳能或电网为电池充电）或 `grid_first`（优先向电网送电，必要时放电电池）。
- **`Start time`**（必需）：时间段的开始时间，格式为 `HH:MM`。
- **`End time`**（必需）：时间段的结束时间，格式为 `HH:MM`。
- **`Enabled`**（必需）：此时间段是否启用。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `growatt_server.update_time_segment`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: growatt_server.update_time_segment
  data:
    device_id: a1b2c3d4e5f6
    segment_id: 1
    batt_mode: battery_first
    start_time: "00:00"
    end_time: "06:00"
    enabled: true
```

</details>

这将使用第一个时间段在午夜到早上 6 点之间为电池充电。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要更新的 Growatt MIN 逆变器。
- **`segment_id`**（`integer`，必需）：要配置的时间段（1 到 9）。
- **`batt_mode`**（`string`，必需）：此时间段的能量优先模式。可选 `load_first` （优先使用太阳能或电池为家庭供电）、`battery_first` （优先使用太阳能或电网为电池充电）或 `grid_first` （优先向电网送电，必要时放电电池）。
- **`start_time`**（`time`，必需）：时间段的开始时间，格式为 `HH:MM`。
- **`end_time`**（`time`，必需）：时间段的结束时间，格式为 `HH:MM`。
- **`enabled`**（`boolean`，必需）：此时间段是否启用。

## 了解更多

电池模式控制放电发生的时间和原因。实际放电功率由**放电功率**数字实体（0 到 100%）控制。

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



- [读取时间段](/home-assistant/actions/growatt_server.read_time_segments/)：从受支持的 MIN 逆变器读取所有电池时间段。

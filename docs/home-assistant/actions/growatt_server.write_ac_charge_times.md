---
title: 写入交流充电时段
action: growatt_server.write_ac_charge_times
domain: growatt_server
description: 将交流充电设置和时段写入受支持的 SPH 逆变器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - growatt_server.read_ac_charge_times
  - growatt_server.write_ac_discharge_times
search: false
---

# 写入交流充电时段

**Growatt Server: 写入交流充电时段** 动作会将交流充电设置以及最多三个充电时段写入受支持的 SPH 逆变器。你只需提供想要更改的字段。任何未提供的字段都会保留其当前值。

:::important
此动作会更改逆变器的充电行为。错误的设置可能会影响电池寿命和充电成本。只有在你了解自己的电池和电价方案的情况下才进行更改。
:::

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本写入交流充电时段：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Growatt Server: 写入交流充电时段**。
6. 选择 **设备**，然后设置你想要更改的值。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示你选择区域、设备、实体或标签。

### UI 中的选项

- **`Device`**（必需）：要写入的 Growatt SPH 逆变器。
- **`Charge power`**（可选）：充电功率限制，以百分比表示（0 到 100）。
- **`Charge stop SOC`**（可选）：停止充电时的电量状态（state of charge），以百分比表示（0 到 100）。
- **`Mains charging enabled`**（可选）：是否启用交流（市电）充电。
- **`Period 1 start`**（可选）：时段 1 的开始时间，格式为 `HH:MM` 或 `HH:MM:SS`。
- **`Period 1 end`**（可选）：时段 1 的结束时间，格式为 `HH:MM` 或 `HH:MM:SS`。
- **`Period 1 enabled`**（可选）：时段 1 是否启用。
- **`Period 2 start`**（可选）：时段 2 的开始时间，格式为 `HH:MM` 或 `HH:MM:SS`。
- **`Period 2 end`**（可选）：时段 2 的结束时间，格式为 `HH:MM` 或 `HH:MM:SS`。
- **`Period 2 enabled`**（可选）：时段 2 是否启用。
- **`Period 3 start`**（可选）：时段 3 的开始时间，格式为 `HH:MM` 或 `HH:MM:SS`。
- **`Period 3 end`**（可选）：时段 3 的结束时间，格式为 `HH:MM` 或 `HH:MM:SS`。
- **`Period 3 enabled`**（可选）：时段 3 是否启用。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作引用为 `growatt_server.write_ac_charge_times`。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: growatt_server.write_ac_charge_times
  data:
    device_id: a1b2c3d4e5f6
    charge_power: 100
    charge_stop_soc: 95
    mains_enabled: true
    period_1_start: "00:00"
    period_1_end: "06:00"
    period_1_enabled: true
```

</details>

此示例会在午夜至早上 6 点之间从电网为电池充电，直至电量状态达到 95%。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要写入的 Growatt SPH 逆变器。
- **`charge_power`**（`integer`，可选）：充电功率限制，以百分比表示（0 到 100）。
- **`charge_stop_soc`**（`integer`，可选）：停止充电时的电量状态，以百分比表示 （0 到 100）。
- **`mains_enabled`**（`boolean`，可选，默认 `false`）：是否启用交流（市电）充电。
- **`period_1_start`**（`time`，可选）：时段 1 的开始时间，格式为 `HH:MM` 或 `HH:MM:SS`。
- **`period_1_end`**（`time`，可选）：时段 1 的结束时间，格式为 `HH:MM` 或 `HH:MM:SS`。
- **`period_1_enabled`**（`boolean`，可选，默认 `false`）：时段 1 是否启用。
- **`period_2_start`**（`time`，可选）：时段 2 的开始时间，格式为 `HH:MM` 或 `HH:MM:SS`。
- **`period_2_end`**（`time`，可选）：时段 2 的结束时间，格式为 `HH:MM` 或 `HH:MM:SS`。
- **`period_2_enabled`**（`boolean`，可选，默认 `false`）：时段 2 是否启用。
- **`period_3_start`**（`time`，可选）：时段 3 的开始时间，格式为 `HH:MM` 或 `HH:MM:SS`。
- **`period_3_end`**（`time`，可选）：时段 3 的结束时间，格式为 `HH:MM` 或 `HH:MM:SS`。
- **`period_3_enabled`**（`boolean`，可选，默认 `false`）：时段 3 是否启用。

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



- [读取交流充电时段](/home-assistant/actions/growatt_server.read_ac_charge_times/)：从受支持的 SPH 逆变器读取交流充电时段。




- [写入交流放电时段](/home-assistant/actions/growatt_server.write_ac_discharge_times/)：将交流放电设置和时段写入支持的 SPH 逆变器。

---
title: 添加充电计划
action: teslemetry.add_charge_schedule
domain: teslemetry
description: 为车辆添加或修改充电计划。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - teslemetry.remove_charge_schedule
  - teslemetry.add_precondition_schedule
  - teslemetry.set_scheduled_charging
search: false
---

# 添加充电计划

**Teslemetry: Add charge schedule** 动作会为您的 Tesla 车辆创建一个基于位置的充电计划，或修改现有计划。计划会告诉车辆在停在特定地点时，在哪些日期和时间段进行充电。

例如，可以用它来设置在家或公司的定期充电，比如仅在工作日夜间电价低谷时段充电。要修改现有计划，请传入其计划 ID。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中添加充电计划：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Teslemetry: Add charge schedule**。
6. 选择要设置计划的 **Vehicle**。
7. 选择计划应运行的 **Days of week**。
8. 打开 **Enable**，使计划生效。
9. _可选_：设置计划的 **Location**、**Start time**、**End time** 和 **Name**。
10. 选择 **Save**。

### 界面中的选项

- **`Vehicle`**：要设置计划的车辆。
- **`Days of week`**：此计划运行的日期。可以选择多个日期。
- **`Enable`**：此计划是否应处于启用状态。
- **`Location`**（可选）：车辆必须所在的大致位置才能使用此计划。默认为您 Home Assistant 的位置。
- **`Start time`**（可选）：计划开始的时间，例如 01:05 表示凌晨 1:05。
- **`End time`**（可选）：计划结束的时间，例如 01:05 表示凌晨 1:05。
- **`One-time`**（可选）：这是否为一次性计划。
- **`Schedule ID`**（可选）：计划的 ID。使用现有 ID 可修改计划。
- **`Name`**（可选）：计划的名称。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `teslemetry.add_charge_schedule`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: teslemetry.add_charge_schedule
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    days_of_week:
      - monday
      - tuesday
      - wednesday
      - thursday
      - friday
    enable: true
    start_time: "23:00"
    end_time: "05:00"
```

</details>

这会添加一个在工作日从晚上 11:00 运行到凌晨 5:00 的充电计划。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要设置计划的车辆的 ID。
- **`days_of_week`**（`list`，必需）：此计划运行的日期。使用小写的日期名称，例如 `monday` 或 `saturday`。
- **`enable`**（`boolean`，必需）：此计划是否应处于启用状态。
- **`location`**（`map`，可选）：车辆必须所在的大致位置才能使用此计划，以包含 `latitude` 和 `longitude` 的映射表示。默认为您 Home Assistant 的位置。
- **`start_time`**（`string`，可选）：计划开始的时间，格式为 `HH:MM`。
- **`end_time`**（`string`，可选）：计划结束的时间，格式为 `HH:MM`。
- **`one_time`**（`boolean`，可选，默认 `false`）：这是否为一次性计划。
- **`id`**（`integer`，可选）：计划的 ID。使用现有 ID 可修改计划。
- **`name`**（`string`，可选）：计划的名称。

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



- [移除充电计划](/home-assistant/actions/teslemetry.remove_charge_schedule/)：从车辆中移除充电计划。




- [添加预热计划](/home-assistant/actions/teslemetry.add_precondition_schedule/)：为车辆添加或修改预热计划。




- [设置预约充电](/home-assistant/actions/teslemetry.set_scheduled_charging/)：设置车辆应开始充电的时间。

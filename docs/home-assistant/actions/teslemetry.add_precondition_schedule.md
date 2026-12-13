---
title: 添加预热计划
action: teslemetry.add_precondition_schedule
domain: teslemetry
description: 为车辆添加或修改预热计划。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - teslemetry.remove_precondition_schedule
  - teslemetry.add_charge_schedule
  - teslemetry.set_scheduled_departure
search: false
---

# 添加预热计划

**Teslemetry: Add precondition schedule** 动作会为您的 Tesla 车辆创建一个基于位置的预热计划，或修改现有计划。预热可以加热电池以提升性能，并加热或冷却座舱，使车辆在您所选日期的指定时间前保持舒适。

您可以用它让座舱为您的日常安排做好准备，例如在工作日早晨出门上班前进行预热。要修改现有计划，请传入其计划 ID。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中添加预热计划：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Teslemetry: Add precondition schedule**。
6. 选择要设置计划的 **车辆**。
7. 选择计划应在哪些 **星期几** 运行。
8. 打开 **启用**，使计划生效。
9. 设置车辆应准备就绪的 **预热时间**。
10. *可选*：为计划设置 **位置** 和 **名称**。
11. 选择 **保存**。

### UI 中的选项

- **`Vehicle`**：要设置计划的车辆。
- **`Days of week`**：此计划运行的日期。您可以选择多天。
- **`Enable`**：此计划是否应处于启用状态。
- **`Location`**（可选）：车辆必须所处的近似位置才能使用此计划。默认为您的 Home Assistant 位置。
- **`Precondition time`**：车辆应完成预热的时间，例如 01:05 表示凌晨 1:05。
- **`One-time`**（可选）：这是否为一次性计划。
- **`Schedule ID`**（可选）：计划的 ID。使用现有 ID 可修改计划。
- **`Name`**（可选）：计划的名称。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `teslemetry.add_precondition_schedule`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: teslemetry.add_precondition_schedule
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    days_of_week:
      - monday
      - tuesday
      - wednesday
      - thursday
      - friday
    enable: true
    precondition_time: "07:30"
```

</details>

这会使座舱在工作日早上 7:30 前完成预热。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要设置计划的车辆 ID。
- **`days_of_week`**（`list`，必需）：此计划运行的日期。使用小写的星期名称，例如 `monday` 或 `saturday`。
- **`enable`**（`boolean`，必需）：此计划是否应处于启用状态。
- **`location`**（`map`，可选）：车辆必须所处的近似位置才能使用此计划，以包含 `latitude` 和 `longitude` 的映射表示。默认为您的 Home Assistant 位置。
- **`precondition_time`**（`string`，必需）：车辆应完成预热的时间，格式为 `HH:MM`。
- **`id`**（`integer`，可选）：计划的 ID。使用现有 ID 可修改计划。
- **`one_time`**（`boolean`，可选，默认 `false`）：这是否为一次性计划。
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



- [移除预热计划](/home-assistant/actions/teslemetry.remove_precondition_schedule/)：从车辆中移除一个预热计划。




- [添加充电计划](/home-assistant/actions/teslemetry.add_charge_schedule/)：为车辆添加或修改充电计划。




- [设置预约出发](/home-assistant/actions/teslemetry.set_scheduled_departure/)：设置出发时间，以便车辆安排充电和预热。

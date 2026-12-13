---
title: 设置预约出发
action: teslemetry.set_scheduled_departure
domain: teslemetry
description: 设置出发时间，以便车辆安排充电和预热。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - teslemetry.set_scheduled_charging
  - teslemetry.add_precondition_schedule
  - teslemetry.navigation_gps_request
search: false
---

# 设置预约出发

**Teslemetry: Set scheduled departure**（设置预约出发）动作会告诉您的 Tesla 车辆您计划何时出发。车辆会利用这个时间完成充电，并预热或冷却座舱，以便在您出发时准备就绪。您还可以让车辆将充电安排到低谷时段。

您可以用它让车辆在早晨通勤时座舱舒适、电量充足，同时在夜间更便宜的低谷时段充电。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中设置预约出发：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Teslemetry: Set scheduled departure**。
6. 选择要安排的 **Vehicle**。
7. 打开 **Enable** 以安排出发时间，或关闭以清除安排。
8. _可选_：打开 **Preconditioning enabled** 并设置 **Departure time**，以便座舱及时准备就绪。
9. _可选_：打开 **Off-peak charging enabled** 并设置 **End off-peak time**，将充电转移到更便宜的低谷时段。
10. 选择 **Save**。

### UI 中的选项

- **`Vehicle`**：要安排的车辆。
- **`Enable`**（可选）：打开或关闭预约出发。
- **`Preconditioning enabled`**（可选）：预热或冷却座舱，以便在出发时间前准备就绪。
- **`Preconditioning weekdays only`**（可选）：仅在工作日应用预热。
- **`Departure time`**（可选）：您计划出发的时间。启用预热时必填。
- **`Off-peak charging enabled`**（可选）：允许充电持续到低谷时段。
- **`Off-peak charging weekdays only`**（可选）：仅在工作日应用低谷时段充电。
- **`End off-peak time`**（可选）：充电应完成的时间。启用低谷时段充电时必填。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `teslemetry.set_scheduled_departure`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: teslemetry.set_scheduled_departure
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    enable: true
    preconditioning_enabled: true
    departure_time: "07:00"
```

</details>

这会安排 7:00 出发，并预热座舱以便及时准备就绪。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要安排的车辆的 ID。
- **`enable`**（`boolean`，可选，默认 `true`）：打开或关闭预约出发。
- **`preconditioning_enabled`**（`boolean`，可选，默认 `false`）：预热或冷却座舱，以便在出发时间前准备就绪。
- **`preconditioning_weekdays_only`**（`boolean`，可选，默认 `false`）：仅在工作日应用预热。
- **`departure_time`**（`string`，可选）：您计划出发的时间，格式为 `HH:MM`。启用预热时必填。
- **`off_peak_charging_enabled`**（`boolean`，可选，默认 `false`）：允许充电持续到低谷时段。
- **`off_peak_charging_weekdays_only`**（`boolean`，可选，默认 `false`）：仅在工作日应用低谷时段充电。
- **`end_off_peak_time`**（`string`，可选）：充电应完成的时间，格式为 `HH:MM`。启用低谷时段充电时必填。

## 了解更多

- 启用预热时，必须提供出发时间。
- 启用低谷时段充电时，必须提供低谷结束时间。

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



- [设置预约充电](/home-assistant/actions/teslemetry.set_scheduled_charging/)：设置车辆应开始充电的时间。




- [添加预热计划](/home-assistant/actions/teslemetry.add_precondition_schedule/)：为车辆添加或修改预热计划。




- [导航到坐标](/home-assistant/actions/teslemetry.navigation_gps_request/)：将车辆的导航设置为指定的纬度和经度。

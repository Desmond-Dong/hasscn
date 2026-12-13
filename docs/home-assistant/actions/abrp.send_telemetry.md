---
title: 发送遥测数据
action: abrp.send_telemetry
domain: abrp
description: 向 A Better Routeplanner 发送车辆的遥测数据点。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 发送遥测数据

**A Better Routeplanner: 发送遥测数据**动作会向 A Better Routeplanner（ABRP）发送车辆的一个遥测数据点，例如电池电量、位置或电池温度。ABRP 使用这些数值进行路线规划，并在其应用中显示。

使用此动作可以向 ABRP 提供它自己无法获取的数据，例如在车辆自身集成（integration）的电量发生变化时转发该数值，使路线规划始终从正确的电量值开始。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中发送遥测数据：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **A Better Routeplanner: 发送遥测数据**。
6. 选择要为其发送遥测数据的**车辆**。
7. 设置一个或多个数值，例如**电池电量**。
8. _可选_：设置数值的测量**时间**。默认为当前时间。
9. 选择**保存**。

### UI 中的选项

- **`Vehicle`**：要为其发送遥测数据的 A Better Routeplanner 车辆。
- **`Time`**（可选）：数值的测量时间。默认为当前时间。
- **`Location`**（可选）：车辆的位置。
- **`State of charge`**（可选）：电池电量，单位为 %。
- **`Power`**（可选）：电池功率，单位为 kW。充电时为负值，行驶时为正值。
- **`Odometer`**（可选）：里程表读数，单位为 km。
- **`Estimated range`**（可选）：车辆估算的剩余续航里程，单位为 km。
- **`Battery temperature`**（可选）：电池温度，单位为 °C。
- **`Charging state`**（可选）：车辆是否已插枪或正在充电。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `abrp.send_telemetry`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: abrp.send_telemetry
  data:
    vehicle: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    soc: 72
    charging_state: charging_ac
    location:
      latitude: 59.3293
      longitude: 18.0686
```

</details>

这会告诉 ABRP 该车辆电量为 72%，正在交流充电，并位于给定位置。

### YAML 中的选项

- **`vehicle`**（`string`，必需）：要为其发送遥测数据的设备 ID。
- **`time`**（`datetime`，可选）：数值的测量时间。默认为当前时间。
- **`location`**（`map`，可选）：车辆的位置，以包含 `latitude` 和 `longitude`（单位为度）的映射表示。
- **`soc`**（`float`，可选）：电池电量，单位为 %。
- **`power`**（`float`，可选）：电池功率，单位为 kW。充电时为负值，行驶时为正值。
- **`odometer`**（`float`，可选）：里程表读数，单位为 km。
- **`estimated_range`**（`float`，可选）：车辆估算的剩余续航里程，单位为 km。
- **`battery_temperature`**（`float`，可选）：电池温度，单位为 °C。
- **`charging_state`**（`string`，可选）：车辆是否已插枪或正在充电。取值为 `charging_ac`、`charging_dc`、`charging_unknown`、`not_charging` 或 `plugged_in` 之一。

此动作不支持目标。请通过**车辆**字段选择车辆。

## 了解更多

- 除车辆外，至少设置一个数值或位置。仅设置时间是不够的。
- 数值使用上面列出的单位，无论 Home Assistant 使用何种单位系统。要转换其他单位，请使用模板。例如，要从以 W 为单位的传感器发送功率，请使用 `{{ states('sensor.my_ev_power') | float / 1000 }}`。
- 您 ABRP 车库中的任何车辆都可以使用，包括与您共享的车辆。已不在您车库中的车辆会被拒绝。
- 只有您发送的数值会更新，ABRP 会保留其他数值。
- 如果您车辆自身的集成会报告数值的测量时间，请将**时间**设置为该时间。否则，数值将以动作运行的时间作为时间戳，这可能晚于实际测量时间。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

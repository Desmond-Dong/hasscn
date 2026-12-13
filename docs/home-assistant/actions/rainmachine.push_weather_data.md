---
title: 推送天气数据
action: rainmachine.push_weather_data
domain: rainmachine
description: 将 Home Assistant 的天气数据发送到 RainMachine 设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - rainmachine.push_flow_meter_data
search: false
---

# 推送天气数据

**RainMachine: Push weather data**（推送天气数据）动作将 Home Assistant 中的天气测量数据发送到 RainMachine 控制器。RainMachine 使用这些数据来决定浇水量，因此为其提供准确的本地天气数据可以改善其浇水决策。

当您在 Home Assistant 中拥有个人气象站，并希望 RainMachine 使用其读数（替代或补充在线预报）时，此功能非常有用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本推送天气数据：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation**（创建自动化）> **Create new automation**（创建新自动化）。
3. 如果您正在设置新的自动化，请在 **When**（当）部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do**（然后执行）部分，选择 **Add action**（添加动作）。
5. 在搜索框中搜索并选择 **RainMachine: Push weather data**。
6. 选择 **Controller**（控制器）并设置您要发送的天气值。
7. 选择 **Save**（保存）。

### UI 中的选项

- **`Controller`**（必需）：要推送天气数据的控制器。
- **`Timestamp`**（可选）：天气数据的 UNIX 时间戳。如果省略，则使用调用时控制器的本地时间。
- **`Min temperature`**（可选）：当前周期内的最低温度，单位为 °C。
- **`Max temperature`**（可选）：当前周期内的最高温度，单位为 °C。
- **`Temperature`**（可选）：当前温度，单位为 °C。
- **`Wind speed`**（可选）：当前风速，单位为 m/s。
- **`Solar radiation`**（可选）：每日太阳辐射，单位为 MJ/m²/d。
- **`Evapotranspiration`**（可选）：蒸散量，单位为 mm。
- **`Quantitative Precipitation Forecast`**（可选）：定量降水预报（QPF），单位为 mm。发送每小时或每天的实测或预报值，而不是累计值。
- **`Measured rainfall`**（可选）：实测降雨量，单位为 mm。发送每小时或每天的实测或预报值，而不是累计值。
- **`Min relative humidity`**（可选）：当前周期内的最低相对湿度，单位为 %RH。
- **`Max relative humidity`**（可选）：当前周期内的最高相对湿度，单位为 %RH。
- **`Weather condition code`**（可选）：当前天气状况代码（WNUM）。
- **`Barometric pressure`**（可选）：当前气压，单位为 kPa。
- **`Dew point`**（可选）：当前露点，单位为 °C。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `rainmachine.push_weather_data`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: rainmachine.push_weather_data
  data:
    device_id: 4de41b1e3d8f0b6e3c0e2a3b1f5a7c9d
    temperature: 21.5
    rain: 2.4
```

</details>

### YAML 中的选项

- **`device_id`**（`string`，必需）：要推送天气数据的控制器。
- **`timestamp`**（`integer`，可选）：天气数据的 UNIX 时间戳。如果省略，则使用调用时控制器的 本地时间。
- **`mintemp`**（`float`，可选）：当前周期内的最低温度，单位为 °C。
- **`maxtemp`**（`float`，可选）：当前周期内的最高温度，单位为 °C。
- **`temperature`**（`float`，可选）：当前温度，单位为 °C。
- **`wind`**（`float`，可选）：当前风速，单位为 m/s。
- **`solarrad`**（`float`，可选）：每日太阳辐射，单位为 MJ/m²/d。
- **`et`**（`float`，可选）：蒸散量，单位为 mm。
- **`qpf`**（`float`，可选）：定量降水预报（QPF），单位为 mm。发送每小时或每天的实测 或预报值，而不是累计值。
- **`rain`**（`float`，可选）：实测降雨量，单位为 mm。发送每小时或每天的实测或预报值， 而不是累计值。
- **`minrh`**（`float`，可选）：当前周期内的最低相对湿度，单位为 %RH。
- **`maxrh`**（`float`，可选）：当前周期内的最高相对湿度，单位为 %RH。
- **`condition`**（`integer`，可选）：当前天气状况代码（WNUM）。
- **`pressure`**（`float`，可选）：当前气压，单位为 kPa。
- **`dewpoint`**（`float`，可选）：当前露点，单位为 °C。

## 谨记

- 在 RainMachine 中的 **Settings**（设置）> **Weather**（天气）> **Developer**（开发者）下启用本地天气推送服务，以便控制器使用您发送的值。
- 所有值均以公制单位发送。该集成不会为您转换单位。
- 有关天气状况代码（WNUM）的选项，请参阅 [RainMachine 天气数据参考](https://github.com/sprinkler/rainmachine-developer-resources/blob/d47e1ad59dee59e34094ad41636ae289275eb973/sdk-parsers/RMDataFramework/rmWeatherData.py#L13)。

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



- [推送流量计数据](/home-assistant/actions/rainmachine.push_flow_meter_data/)：将流量计数据从 Home Assistant 发送到 RainMachine 设备。

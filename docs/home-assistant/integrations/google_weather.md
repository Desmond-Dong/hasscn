---
title: Google Weather
ha_release: 2025.12
ha_domain: google_weather
ha_integration_type: service
ha_category:
  - Forecasts
ha_iot_class: Cloud Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@tronikos'
ha_platforms:
  - diagnostics
  - sensor
  - weather
description: 有关如何在 Home Assistant 中集成 Google Weather 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Google Weather

此集成使用 [Google Weather](https://developers.google.com/maps/documentation/weather) 作为您所在位置天气数据的来源。

## 前提条件

您需要一个 API 密钥。请按照 [Google 开发者文档](https://developers.google.com/maps/documentation/weather/get-api-key)中的说明创建 API 密钥。

:::note
有关定价，请参阅 [Google 开发者文档中的计费部分](https://developers.google.com/maps/documentation/weather/usage-and-billing)。

只要每月请求量不超过 10,000 次，即可免费使用。
:::

## 配置

要将 Google Weather service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=google_weather)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=google_weather) 按钮。

- 搜索 **Google Weather** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## Google Weather 自动化示例

当有东西对预报数据做出响应时，预报数据才最有用。以下是一些帮助您入门的想法。有关这些示例所使用动作的完整演练，请参阅[获取分钟级预报](/home-assistant/actions/google_weather.get_minute_forecast/)。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在下雨前获得提醒

每 15 分钟检查一次降水临近预报，当预计未来半小时内将开始降水时发送通知。如果降水已经在下，则保持安静，因此您只会在雨开始前收到提醒。由于它每 15 分钟检查一次并展望未来 30 分钟，通常会对同一场雨通知您两次：第一次是提前提醒，第二次则更接近降雨开始时间。按此频率，该自动化每月会增加约 2,900 次调用，配置一个位置时可以承受，但两个位置则不行。

- **触发器**：时间模式，每 15 分钟
- **动作**：Google Weather：获取分钟级预报
  - **目标**：Home（`weather.home`）
  - **响应变量**：`nowcast`
- **条件**：模板，当前没有降水且下一次降水将在 30 分钟内开始
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

### 自动化：雨要来了时跳过洒水器

在晚间浇水运行之前，检查临近预报，仅当未来 6 小时内预计降雨量少于 1 毫米时才开启洒水器。

- **触发器**：时间，19:00:00
- **动作**：Google Weather：获取分钟级预报
  - **目标**：Home（`weather.home`）
  - **响应变量**：`nowcast`
- **条件**：模板，预计总降雨量少于 1 毫米
- **动作**：开启开关
  - **目标**：洒水器

## 数据更新

此集成会获取：

- 每 15 分钟获取一次当前天气状况
- 每 1 小时获取一次未来 10 天的每日天气预报
- 每 1 小时获取一次未来 24 小时的逐小时天气预报

这相当于每月 4,464 次请求，也就是说您最多可以配置 2 个位置，同时仍保持在 10,000 次免费使用额度之内。

`weather.get_forecasts` 动作使用缓存的预报数据，不会向 Google 发出任何额外的 API 调用。您可以放心地在模板或自动化中使用此动作，而不会影响您的配额使用。

`google_weather.get_minute_forecast` 动作的工作方式不同：它不使用缓存，每次调用都会向 Google 发送一个计入配额的新请求。配置一个位置时，10,000 次免费月度请求中约有 5,500 次可供它使用，大约相当于每 8 分钟调用一次。请在您自己控制的时间表上调用它，例如时间模式，而不要从会自行重新渲染的模板中调用。

## 已知限制

- 在日本和韩国，Google Weather 仅提供每日和逐小时预报（不支持每日两次的预报和 `google_weather.get_minute_forecast` 动作），并且不报告阵风速度、云量、能见度、炎热指数、风寒指数、雷暴概率和每日体感温度。
- Google 将 `google_weather.get_minute_forecast` 动作所使用的降水临近预报作为一项实验性、正式发布前的功能提供。其时间段的长度取决于所在位置，为 2 分钟或 15 分钟，并且它在您所在地区的可用性可能会发生变化。

## 故障排除

- 在提交 issue 之前，请先[启用调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)并附上日志。

## 移除集成

### 从 Home Assistant 中移除集成实例

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择集成卡片。
2. 在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择**删除**。
   - 根据集成的不同，条目会列在以下标题之一下方：
     - **设备**
     - **集线器**
     - **服务**
     - **集成条目**
3. 要确认，请选择**删除**。
   - Home Assistant 还会删除该条目的设备和实体。
4. 如果 Home Assistant 要求你重启，请[重启 Home Assistant](/home-assistant/common-tasks/general/restarting/#restarting-home-assistant)。
5. 如果 Home Assistant 询问是否也删除应用凭据，请选择**移除**或**保留**。
   - 如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。
   - 要稍后删除它们，请参阅[删除应用凭据](/home-assistant/integrations/application_credentials/#deleting-application-credentials)。

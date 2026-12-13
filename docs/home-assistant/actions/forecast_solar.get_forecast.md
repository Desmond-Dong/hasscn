---
title: 获取预报
action: forecast_solar.get_forecast
domain: forecast_solar
response: required
description: 返回来自 Forecast.Solar 的太阳能发电预报。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 获取预报

使用此动作从 [Forecast.Solar](/home-assistant/integrations/forecast_solar/) 获取完整的太阳能发电预报，例如用于规划何时在阳光充足时运行洗碗机或为汽车充电。预报传感器只提供几个关键数字，而此动作则按时间段为您提供完整的预报。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中获取预报：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Forecast.Solar: Get forecast**。
6. 在 **Forecast.Solar entry** 中，选择您的 Forecast.Solar 配置。
7. 可选：设置 **Start** 和 **End** 以将预报限制在某个时间段内，并选择一个 **Resolution**。
8. 在 **Response variable** 字段中，输入一个用于存储预报的名称，例如 `solar_forecast`。您将在后续步骤中使用此名称来读取预报。
9. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Forecast.Solar entry`**（必需）：要获取其预报的 Forecast.Solar 配置。
- **`Start`**（可选）：预报中包含的最早时间。如果留空，预报将从可用数据的起始处开始。
- **`End`**（可选）：预报应停止的时间。在此时间或之后开始的时间段将被排除。如果留空，预报将持续到可用数据的末尾。
- **`Resolution`**（可选）：预报的详细程度。**Native（15 分钟或每小时，取决于账户）**使用 Forecast.Solar 提供的时间段：付费账户为 15 分钟，免费账户为一小时。**Aggregated to whole hours** 将它们合并为每小时的时间段。如果留空，则使用 **Native**。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `forecast_solar.get_forecast`。由于此动作会返回响应，请使用 `response_variable` 来捕获结果。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: forecast_solar.get_forecast
  data:
    config_entry: YOUR_CONFIG_ENTRY_ID
    start: "2026-09-30 06:00:00"
    end: "2026-09-30 20:00:00"
    resolution: hourly
  response_variable: solar_forecast
```

</details>

这将返回 9 月 30 日 6:00 到 20:00 之间的每小时预报。

### YAML 中的选项

- **`config_entry`**（`string`，必需）：要获取其预报的 Forecast.Solar 配置条目的 ID。
- **`start`**（`datetime`，可选）：要包含的最早时间。不带时区的时间将使用您的 Forecast.Solar 位置的时区。
- **`end`**（`datetime`，可选）：预报应停止的时间。在此时间或之后开始的时间段将被排除。不带时区的时间将使用您的 Forecast.Solar 位置的时区。
- **`resolution`**（`string`，可选，默认 `raw`）：使用 `raw` 表示 Forecast.Solar 提供的时间段，或使用 `hourly` 将它们合并为整小时。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应包含两个映射，每个映射都以时间段的开始时间作为键：

- `watts`：该时间的估计功率，单位为瓦。使用 `hourly` 时，这是该小时的平均值。
- `wh_period`：从该时间开始的时间段内产生的估计能量，单位为瓦时。使用 `hourly` 时，这是该小时的总和。

时间包含您的 Forecast.Solar 位置的时区。响应的简化示例如下：

```yaml
watts:
  "2026-09-30T08:00:00+02:00": 412
  "2026-09-30T09:00:00+02:00": 1350
  "2026-09-30T10:00:00+02:00": 2280
wh_period:
  "2026-09-30T08:00:00+02:00": 395
  "2026-09-30T09:00:00+02:00": 1312
  "2026-09-30T10:00:00+02:00": 2241
```

## 需要了解的信息

- 此动作返回 Home Assistant 已有的预报，不会向 Forecast.Solar 请求新的预报。预报更新的频率取决于您的账户，请参阅[数据更新](/home-assistant/integrations/forecast_solar/#data-updates)。
- 如果您设置的 **End** 早于 **Start**，此动作将失败并报错。
- 如果您添加了多个平面，预报会将它们全部合并，就像预报传感器一样。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：告诉我明天阳光最充足的一小时

每天晚上获取明天的预报，并将预期太阳能功率最大的一小时发送到您的手机。用它来规划何时运行洗衣机或为汽车充电。

- **触发器**：时间
  - **At time**：20:00
- **动作**：Forecast.Solar: Get forecast
  - **Forecast.Solar entry**：您的 Forecast.Solar 配置
  - **Start**：明天 00:00
  - **End**：后天 00:00
  - **Resolution**：Aggregated to whole hours
  - **Response variable**：`solar_forecast`
- **动作**：发送通知消息
  - **Target**：My Device（`notify.my_device`）

<details>
<summary>发送明天最阳光时段的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Send the sunniest hour of tomorrow"
  triggers:
    - trigger: time
      at: "20:00:00"
  actions:
    - action: forecast_solar.get_forecast
      data:
        config_entry: YOUR_CONFIG_ENTRY_ID
        start: "{{ today_at() + timedelta(days=1) }}"
        end: "{{ today_at() + timedelta(days=2) }}"
        resolution: hourly
      response_variable: solar_forecast
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          {% set best = solar_forecast.watts
            | dictsort(false, 'value') | last %}
          Tomorrow's sunniest hour starts at
          {{ as_datetime(best[0]).strftime('%H:%M') }}.
```

</details>

</details>

### 自动化：当阳光充足时启动洗碗机

在中午检查未来三小时内预计有多少太阳能。如果至少有 2 kWh，则打开插在智能插座上的洗碗机。

- **触发器**：时间
  - **At time**：12:00
- **动作**：Forecast.Solar: Get forecast
  - **Forecast.Solar entry**：您的 Forecast.Solar 配置
  - **Start**：现在
  - **End**：三小时后
  - **Response variable**：`solar_forecast`
- **条件**：模板
  - `wh_period` 的总和为 2000 Wh 或更多
- **动作**：打开开关
  - **Target**：洗碗机插座（`switch.dishwasher_plug`）

<details>
<summary>有阳光时启动洗碗机的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Start the dishwasher when enough sun is coming"
  triggers:
    - trigger: time
      at: "12:00:00"
  actions:
    - action: forecast_solar.get_forecast
      data:
        config_entry: YOUR_CONFIG_ENTRY_ID
        start: "{{ now() }}"
        end: "{{ now() + timedelta(hours=3) }}"
      response_variable: solar_forecast
    - condition: template
      value_template: >
        {{ solar_forecast.wh_period.values() | sum >= 2000 }}
    - action: switch.turn_on
      target:
        entity_id: switch.dishwasher_plug
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

---
title: 获取降水预报
action: environment_canada.get_precipitation_forecast
domain: environment_canada
response: required
description: 检索某个 Environment Canada 位置的降水预报序列。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - environment_canada.get_alerts
  - environment_canada.get_forecasts
  - environment_canada.set_radar_type
search: false
---

# 获取降水预报

使用此动作获取你的某个 Environment Canada 位置的降水预报序列：一个覆盖近期过去和未来一小时左右的短间隔序列，以及一个覆盖未来最多两天的逐小时序列。结果用于构建你自己的降水图表，例如通过模板传感器或自定义卡片。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本获取降水预报：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Environment Canada：获取降水预报**。
6. 选择要获取降水预报的 **Environment Canada 服务**，并设置你需要的任何选项。
7. 在 **响应变量** 字段中，输入一个用于存储数据的名称，例如 `precipitation`。
8. 选择 **保存**。

此动作不支持目标。在 UI 中，不会提示你选择区域、设备、实体或标签。

### UI 中的选项

- **`Environment Canada 服务`**（必需）：要获取降水预报的 Environment Canada 位置。
- **`降水类型`**（可选）：要报告的降水类型。为 auto、rain 或 snow 之一。默认为 auto，它会从雷达检测类型。
- **`过去分钟数`**（可选）：短间隔序列向前追溯多远（分钟），从 0 到 180。默认为 60。
- **`未来分钟数`**（可选）：短间隔序列向前延伸多远（分钟），从 0 到 72。默认为 72。
- **`逐小时序列小时数`**（可选）：逐小时序列的长度（小时），从 0 到 48。零会禁用逐小时序列。默认为 24。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `environment_canada.get_precipitation_forecast`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: environment_canada.get_precipitation_forecast
  data:
    config_entry_id: YOUR_CONFIG_ENTRY_ID
  response_variable: precipitation
```

</details>

这会将所选位置的降水预报序列存储在 `precipitation` 中。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要获取降水预报的 Environment Canada 位置。
- **`precip_type`**（`string`，可选）：要报告的降水类型。为 auto、rain 或 snow 之一。默认为 auto， 它会从雷达检测类型。
- **`past_minutes`**（`integer`，可选）：短间隔序列向前追溯多远（分钟），从 0 到 180。默认为 60。
- **`future_minutes`**（`integer`，可选）：短间隔序列向前延伸多远（分钟），从 0 到 72。默认为 72。
- **`hourly_hours`**（`integer`，可选）：逐小时序列的长度（小时），从 0 到 48。零会禁用逐小时序列。 默认为 24。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应包含三个键：

- `nowcast`：一个短间隔降水率序列，将近期的雷达观测与接下来约一小时的雷达外推相结合。
- `hourly`：一个逐小时降水量、概率和类型序列，覆盖未来最多两天。
- `metadata`：该序列的归属和参考信息，例如最近一次雷达观测的时间戳。

每个 `nowcast` 条目都有一个 `timestamp` 字段，以及诸如 `rate`、`unit`、`precip_type` 和 `forecast` 等字段；对于外推条目，`forecast` 为 `true`，对于观测条目则为 `false`。每个 `hourly` 条目都有一个 `timestamp` 字段，以及诸如 `amount`、`probability`、`conditional_amount`、`expected_amount` 和 `precip_type` 等字段。

```yaml
nowcast:
  - timestamp: "2024-01-01T12:00:00+00:00"
    rate: 1.2391
    unit: mm/h
    precip_type: rain
    forecast: false
hourly:
  - timestamp: "2024-01-01T13:00:00+00:00"
    amount: 1.726
    probability: 57
    conditional_amount: 0.909
    expected_amount: 0.518
    precip_type: Rain
metadata:
  attribution: Data provided by Environment Canada
  timestamp: "2024-01-01T12:00:00+00:00"
```

## 注意事项

- 与本集成中的天气和雷达摄像头实体不同，此动作没有协调器作为后端：每次调用都会直接查询 Environment Canada，因此响应反映调用时最新可用的雷达和模型数据。
- 在几分钟内使用相同位置和选项重复调用时，可以复用非常近期的结果，而不会触发新的查询。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：通知未来一小时的降雨

此自动化每 10 分钟检查一次短间隔序列，如果接下来一小时内有任何降水率大于零，就通过即将到来的降水率通知你，这样你无需查看应用就能知道即将开始下雨。

- **触发器**：时间模式（每 10 分钟）
- **动作**：Environment Canada：获取降水预报
  - **降水类型**：雨（rain）
  - **过去分钟数**：0
  - **未来分钟数**：60
- **条件**：模板
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>未来一小时有雨时通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify about rain in the next hour"
  triggers:
    - trigger: time_pattern
      minutes: "/10"
  actions:
    - action: environment_canada.get_precipitation_forecast
      data:
        config_entry_id: YOUR_CONFIG_ENTRY_ID
        precip_type: rain
        past_minutes: 0
        future_minutes: 60
      response_variable: precipitation
    - condition: template
      value_template: >
        {{ precipitation.nowcast | selectattr('rate', 'gt', 0) | list
        | count > 0 }}
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Rain expected in the next hour: {{ precipitation.nowcast
          | map(attribute='rate') | list }}
```

</details>

</details>

### 自动化：通知未来 24 小时内的降水

此自动化每天晚上运行，获取逐小时序列，并通知你预期的总量，以便你为第二天做计划。

- **触发器**：时间（21:00）
- **动作**：Environment Canada：获取降水预报
  - **Environment Canada 服务**：`YOUR_CONFIG_ENTRY_ID`
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>未来 24 小时有降水时通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify about precipitation in the next 24 hours"
  triggers:
    - trigger: time
      at: "21:00:00"
  actions:
    - action: environment_canada.get_precipitation_forecast
      data:
        config_entry_id: YOUR_CONFIG_ENTRY_ID
      response_variable: precipitation
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Expected precipitation over the next 24 hours: {{
          precipitation.hourly | sum(attribute='expected_amount')
          | round(1) }} mm.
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




- [设置雷达类型](/home-assistant/actions/environment_canada.set_radar_type/)：设置 Environment Canada 雷达摄像头显示的雷达图像类型。

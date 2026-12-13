---
title: 获取价格预测
action: ecosmart.get_forecasts
domain: ecosmart
response: required
description: 从 ecosmart 获取新西兰某个接入点（connection point）的批发价格预测。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 获取价格预测

使用此动作可以获取你的某个接入点（connection point）未来半小时时段的批发价格预测。该预测来自市场公布的价格计划，因此其可预测的时间跨度在一天中会有所变化，而且它只是预测，并非对你实际支付价格的承诺。

例如，你可以利用该结果，在预测价格最便宜的半小时启动热泵或为电池充电。

此动作每次运行时都会请求 ecosmart API，且每次运行都会计入与现货价格传感器相同的每分钟请求限额。请在需要最新预测时运行它，例如在短期价格计划重新发布的每 30 分钟运行一次，而不是每分钟运行。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中获取价格预测：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **ecosmart: Get price forecast**。
6. 选择要预测的 **Connection point**。密钥上的每个接入点都是一个独立的设备，以你账单上的 ICP 编号命名。
7. 在 **Response variable** 字段中，输入一个用于存储预测的名称，例如 `forecast`。你将在后续步骤中使用此名称来读取预测。
8. 选择 **Save**。

此动作不支持目标。你需要在其专属字段中选择接入点，而不是通过区域、实体或标签来选择。

### UI 中的选项

- **`Connection point`**（必需）：要获取价格预测的接入点（ICP）。密钥上的每个 ICP 都是一个独立的设备，以你账单上的 ICP 编号命名。价格按电网退出点（grid exit point）设定，因此共享同一电网退出点的接入点会获得相同的预测。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `ecosmart.get_forecasts`。请将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: ecosmart.get_forecasts
  data:
    device_id: <id>
  response_variable: forecast
```

</details>

这会获取该接入点的价格预测。获取设备 ID 最简单的方法是在 UI 编辑器中选择接入点，然后切换到 YAML。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要获取价格预测的接入点（ICP）设备的 ID。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应包含 `forecasts`：一个预测半小时时段的列表，按时间从早到晚排序。当你的电网退出点没有发布预测时，该列表为空。其可预测的时间跨度在一天中会有所变化，通常远小于一周。

每个预测的半小时时段包含以下字段：

- `start_time`：半小时时段的开始时间，采用 UTC。
- `price`：预测批发价格，单位为每千瓦时美分（含 GST），与现货价格传感器使用相同的单位。该值可以为负数。
- `price_excl_gst`：相同价格，但不含 GST。

响应的简化示例如下：

```yaml
forecasts:
  - start_time: "2026-08-24T15:00:00+00:00"
    price: 3.8238
    price_excl_gst: 3.325
  - start_time: "2026-08-24T15:30:00+00:00"
    price: 0.2289
    price_excl_gst: 0.199
```

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

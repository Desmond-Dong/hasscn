---
title: 获取指定日期的价格指数
action: nordpool.get_price_indices_for_date
domain: nordpool
response: required
description: 检索指定日期的价格指数。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - nordpool.get_prices_for_date
search: false
---

# 获取指定日期的价格指数

**Nord Pool: Get price indices for date** 动作会以您选择的分辨率时间，检索任何已发布价格的日期的价格信息。

例如，您可以在基于触发器的模板传感器中使用该结果。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中获取某一天的价格指数：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Nord Pool: Get price indices for date**。
6. 选择 **Config entry** 和 **Date**。可选地，设置 **Areas**、**Currency** 和 **Resolution**。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `prices`。
8. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Config entry`**（必需）：此动作要使用的 Nord Pool 配置条目。
- **`Date`**（必需）：要获取价格指数的日期。仅允许从过去两个月到未来一天的日期。
- **`Areas`**（可选）：要获取价格的一个或多个市场区域。如果留空，则使用配置条目中的区域。
- **`Currency`**（可选）：获取价格所用的货币。如果留空，则使用配置条目中的货币。
- **`Resolution`**（可选）：价格的分辨率时间，以分钟为单位。可选 15、30 或 60。默认为 60。

:::note
公共 API 仅提供最多过去两个月的历史价格信息。尽管 Nord Pool 运行在 CET/CEST 时区，但所有数据均以 UTC 返回。明天的价格通常在 CET/CEST 时间 13:00 左右发布。提前请求会返回错误。
:::

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `nordpool.get_price_indices_for_date`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: nordpool.get_price_indices_for_date
  data:
    config_entry: 1234567890a
    date: "2024-11-10"
    areas:
      - "SE3"
      - "SE4"
    currency: "SEK"
    resolution: 15
  response_variable: prices
```

</details>

这将以瑞典克朗为单位，获取指定日期 SE3 和 SE4 区域的 15 分钟价格指数。

### YAML 中的选项

- **`config_entry`**（`string`，必需）：此动作要使用的 Nord Pool 配置条目。
- **`date`**（`date`，必需）：要获取价格指数的日期。仅允许从过去两个月到未来一天的日期。
- **`areas`**（`list`，可选）：要获取价格的一个或多个市场区域。如果留空，则使用配置条目中的区域。
- **`currency`**（`string`，可选）：获取价格所用的货币。如果留空，则使用配置条目中的货币。
- **`resolution`**（`integer`，可选）：价格的分辨率时间，以分钟为单位。可选 15、30 或 60。 默认为 60。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应中每个请求的区域包含一个条目。每个区域包含一个价格区间列表，具有以下字段：

- `start`: 区间的开始日期和时间，UTC 时间。
- `end`: 区间的结束日期和时间，UTC 时间。
- `price`: 该区间的价格，以请求的货币每 MWh 计。

响应的简短示例如下：

```yaml
SE3:
  - start: "2024-11-10T00:00:00+00:00"
    end: "2024-11-10T00:15:00+00:00"
    price: 320.5
  - start: "2024-11-10T00:15:00+00:00"
    end: "2024-11-10T00:30:00+00:00"
    price: 298.1
```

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



- [获取指定日期的价格](/home-assistant/actions/nordpool.get_prices_for_date/)：检索特定日期的价格。

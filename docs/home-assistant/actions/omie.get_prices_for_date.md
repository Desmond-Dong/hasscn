---
title: 获取指定日期的价格
action: omie.get_prices_for_date
domain: omie
response: required
description: 检索西班牙、葡萄牙或两国在特定日期的 OMIE 电力现货价格。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 获取指定日期的价格

使用此动作（action）可检索西班牙、葡萄牙或两国在特定日期的日前电力现货价格。

OMIE 传感器始终反映当前价格。此动作则允许您获取任何已发布日期的价格，这在您想要提前查看时非常有用。例如，您可以比较明天的价格，或安排电器在最便宜的时段运行。

次日的价格每天大约在欧洲中部时间（CET/CEST）13:30 发布。如果您请求的日期尚未发布，该动作会报告价格不可用。同样，如果您请求的日期早于开始提供 15 分钟粒度价格的日期，该动作会报告该日期没有价格，并告知您可以请求的最早日期。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化（automation）或脚本（script）中获取价格：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **OMIE - Spain and Portugal electricity prices: Get prices for date**。
6. 选择您想要的 **Date**，并选择要获取价格的 **Countries**。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `prices`。
8. 选择 **Save**。

### 用户界面中的选项

- **`Date`**（必需）：要获取价格的日期。
- **`Countries`**（必需）：要获取价格的国家。可选择西班牙、葡萄牙或两者。默认选择两者。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `omie.get_prices_for_date`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: omie.get_prices_for_date
  data:
    date: "2026-07-08"
    countries:
      - es
      - pt
  response_variable: prices
```

</details>

这会获取指定日期西班牙和葡萄牙两国的价格。

### YAML 中的选项

- **`date`**（`date`，必需）：要获取价格的日期，格式为 YYYY-MM-DD。
- **`countries`**（`list`，必需）：要获取价格的国家。列表中包含 es、pt 或两者。 默认为两者。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应中包含每个所请求国家对应的键：`es` 代表西班牙，`pt` 代表葡萄牙。如果您请求了两个国家，则两个键都存在。

每个键包含一个 15 分钟间隔的列表。每个间隔包含以下字段：

- `start`: 间隔的开始时间，采用 CET/CEST 时区。
- `end`: 间隔的结束时间，采用 CET/CEST 时区。
- `price`: 该间隔的电力现货价格，单位为 €/kWh。

响应的简化示例如下：

```yaml
es:
  - start: "2026-07-08T00:00:00+02:00"
    end: "2026-07-08T00:15:00+02:00"
    price: 0.03415
  - start: "2026-07-08T00:15:00+02:00"
    end: "2026-07-08T00:30:00+02:00"
    price: 0.03521
pt:
  - start: "2026-07-08T00:00:00+02:00"
    end: "2026-07-08T00:15:00+02:00"
    price: 0.0361
  - start: "2026-07-08T00:15:00+02:00"
    end: "2026-07-08T00:30:00+02:00"
    price: 0.0372
```

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

---
title: 获取用电价格
action: easyenergy.get_energy_usage_prices
domain: easyenergy
response: required
description: 从 easyEnergy 请求用电价格。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - easyenergy.get_gas_prices
  - easyenergy.get_energy_return_prices
search: false
---

# 获取用电价格

**easyEnergy: 获取用电价格**动作会从 easyEnergy 获取您使用（购买）的能源价格，并将其作为响应数据返回。

此动作不针对实体（entity）。相反，您需要选择要使用的 easyEnergy 配置条目。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中获取用电价格：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **easyEnergy: 获取用电价格**。
6. 选择要使用的**配置条目**，并根据需要设置任意选项。
7. 选择**保存**。

### UI 中的选项

- **`Config entry`**（必需）：此动作要使用的 easyEnergy 配置条目。
- **`VAT included`**（必需）：返回的价格是否包含增值税（VAT）。
- **`Granularity`**（可选）：电价的时间间隔大小，可以是每小时或每刻钟。
- **`Price type`**（可选）：要获取的价格类型，可以是市场价或全包价。
- **`Start`**（可选）：获取价格的起始日期和时间。如果省略，默认为今天。
- **`End`**（可选）：获取价格的截止日期和时间。如果省略，默认为今天。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `easyenergy.get_energy_usage_prices`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: easyenergy.get_energy_usage_prices
  data:
    config_entry: "013713c172577bada2874a32dbe44feb"
    incl_vat: true
  response_variable: usage_prices
```

</details>

这会获取用电价格并将其存储在 `usage_prices` 响应变量中。

### YAML 中的选项

- **`config_entry`**（`string`，必需）：此动作要使用的 easyEnergy 配置条目。
- **`incl_vat`**（`boolean`，必需，默认 `true`）：返回的价格是否包含增值税（VAT）。
- **`granularity`**（`string`，可选，默认 `hour`）：电价的时间间隔大小。使用 `hour` 表示每小时价格， 或使用 `quarter` 表示每刻钟价格。
- **`price_type`**（`string`，可选，默认 `market`）：要获取的价格类型。使用 `market` 表示纯市场价格， 或使用 `invoice` 表示全包价。
- **`start`**（`datetime`，可选）：获取价格的起始日期和时间。如果省略，默认为今天。
- **`end`**（`datetime`，可选）：获取价格的截止日期和时间。如果省略，默认为今天。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应数据是一个包含 `prices` 列表的映射。每个条目都有一个 `timestamp`（字符串）和一个 `price`（数字）。

```yaml
prices:
  - timestamp: "2023-12-09 03:00:00+00:00"
    price: 0.08418
  - timestamp: "2023-12-09 04:00:00+00:00"
    price: 0.08758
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



- [获取天然气价格](/home-assistant/actions/easyenergy.get_gas_prices/)：从 easyEnergy 请求天然气价格。




- [获取能源回馈价格](/home-assistant/actions/easyenergy.get_energy_return_prices/)：从 easyEnergy 请求能源回馈价格。

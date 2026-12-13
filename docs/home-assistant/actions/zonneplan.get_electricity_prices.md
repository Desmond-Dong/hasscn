---
title: 获取电价
action: zonneplan.get_electricity_prices
domain: zonneplan
description: 返回 Zonneplan 账户的电价，按小时或按一刻钟。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 获取电价

**Zonneplan: Get electricity prices** 动作会返回集成从 Zonneplan 获取的所有电价，按小时或按一刻钟。这些价格是 EUR/kWh 的全包价格，与价格传感器显示的价格相同。

列表从前一天下午开始，到今天结束。在 Zonneplan 发布明天的价格之后（通常在欧洲中部时间 13:00 左右），列表会延伸到明天结束。该动作使用上次更新时的价格，因此不会联系 Zonneplan。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中获取电价：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Zonneplan: Get electricity prices**。
6. 选择您的 Zonneplan 账户的 **Config entry**，以及一个 **Interval**。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `electricity_prices`。
8. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Config entry`**（必需）：要获取其价格的 Zonneplan 配置条目。
- **`Interval`**（必需）：选择 **Hour**（默认选中）以获取每小时的价格，或选择 **Quarter hour** 以获取每 15 分钟的价格。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `zonneplan.get_electricity_prices`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: zonneplan.get_electricity_prices
  data:
    config_entry: YOUR_CONFIG_ENTRY_ID
    interval: quarter
  response_variable: electricity_prices
```

</details>

### YAML 中的选项

- **`config_entry`**（`string`，必需）：要获取其价格的 Zonneplan 配置条目。
- **`interval`**（`string`，必需）：`hour` 表示每小时的价格，`quarter` 表示每 15 分钟的价格。

## 响应数据

响应包含一个按时间排序的 `prices` 列表。每个条目包含以下字段：

- `start`：小时或一刻钟的开始时间，UTC 时间。
- `end`：小时或一刻钟的结束时间，UTC 时间。
- `price`：EUR/kWh 的全包电价。

响应的简化示例如下：

```yaml
prices:
  - start: "2026-11-03T23:00:00+00:00"
    end: "2026-11-04T00:00:00+00:00"
    price: 0.2604541
  - start: "2026-11-04T00:00:00+00:00"
    end: "2026-11-04T01:00:00+00:00"
    price: 0.2398012
```

如果 Zonneplan 账户没有电力合同，该动作将失败并报错。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

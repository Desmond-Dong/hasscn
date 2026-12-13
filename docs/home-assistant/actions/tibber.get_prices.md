---
title: 获取电价
action: tibber.get_prices
domain: tibber
response: required
description: 获取指定日期范围内的 Tibber 每小时电价。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 获取电价

使用此动作获取您的 Tibber 住宅的每小时电价。您可以获取今天的电价，也可以设置日期范围来获取特定时段的电价。

例如，您可以使用结果来找到运行电器的最便宜时段。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取电价：

1. 进入 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Tibber: Get energy prices**。
6. 可选：设置 **Start** 和 **End** 以获取特定时段的电价。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Start`**（可选）：开始获取电价的日期和时间。如果省略，默认为今天。
- **`End`**（可选）：获取电价的截止日期和时间。如果省略，默认为今天结束。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `tibber.get_prices`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: tibber.get_prices
  data:
    start: "2024-01-01 00:00:00"
    end: "2024-01-01 23:00:00"
  response_variable: energy_prices
```

</details>

这将获取 2024 年 1 月 1 日的电价。

### YAML 中的选项

- **`start`**（`string`，可选）：开始获取电价的日期和时间，例如 2024-01-01 00:00:00。如果省略，默认为今天。
- **`end`**（`string`，可选）：获取电价的截止日期和时间，例如 2024-01-01 23:00:00。如果省略，默认为今天结束。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应是一个包含 `prices` 键的字典，其中为您的每个 Tibber 住宅保存一个条目。每个住宅包含一个电价条目列表，每个条目包含以下字段：

- `start_time`: 电价的开始时间，以本地时间返回。
- `price`: 该时段的总电价（包含电费和税费）。
响应的简化示例如下：

```yaml
prices:
  Nickname_Home:
    - start_time: "2023-12-09 03:00:00+02:00"
      price: 0.46914
    - start_time: "2023-12-09 03:15:00+02:00"
      price: 0.46914
```

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

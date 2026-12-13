---
title: 获取预报
action: stookwijzer.get_forecast
domain: stookwijzer
response: required
description: 从 Stookwijzer 获取建议预报。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 获取预报

**Stookwijzer: Get forecast** 动作会获取 Stookwijzer 建议预报，并将其作为[响应数据](/home-assistant/docs/automation/action/#action-response-data)返回。

当您希望自动化或模板读取即将到来的 Stookwijzer 建议时，此功能非常有用，例如用于决定当天晚些时候是否点燃木柴火。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体（entity）或标签。相反，您可以通过 **Stookwijzer instance** 选项选择要查询的 Stookwijzer 实例。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中获取预报：

1. 进入 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Stookwijzer: Get forecast**。
6. 选择要从中获取预报的 **Stookwijzer instance**。
7. 在 **Response variable** 字段中，输入一个用于存储预报的名称，例如 `stookwijzer_forecast`。
8. 选择 **Save**。

### 用户界面中的选项

- **`Stookwijzer instance`**（必需）：要从中获取预报的 Stookwijzer 实例。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `stookwijzer.get_forecast`。由于此动作会返回响应，请使用 `response_variable` 来捕获结果。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: stookwijzer.get_forecast
  data:
    config_entry_id: 1b4a46c6d0f3406c80d275f5b0c6483b
  response_variable: stookwijzer_forecast
```

</details>

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要从中获取预报的 Stookwijzer 配置条目的 ID。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应包含一个 `forecast` 字段。`forecast` 是一个建议条目列表，每个条目包含以下字段：

- `datetime`: 预报建议的时间，例如 `2025-02-12T17:00:00+01:00`。
- `advice`: 预报的建议代码，例如 `code_yellow`。
- `final`: 该建议是最终结果还是仍可能变化，取值为 `true` 或 `false`。

一个响应示例如下：

```yaml
forecast:
  - datetime: "2025-02-12T17:00:00+01:00"
    advice: code_yellow
    final: true
  - datetime: "2025-02-12T23:00:00+01:00"
    advice: code_yellow
    final: true
  - datetime: "2025-02-13T05:00:00+01:00"
    advice: code_orange
    final: false
  - datetime: "2025-02-13T11:00:00+01:00"
    advice: code_red
    final: false
```

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

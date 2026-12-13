---
title: 数算 Omer
action: jewish_calendar.count_omer
domain: jewish_calendar
response: required
description: 返回在指定日期数算 Omer 的用语。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 数算 Omer

**Jewish Calendar: Count the Omer** 动作返回在指定日期数算 Omer 的用语。

当你希望自动化或脚本来播报或显示每日的 Omer 计数时，这非常有用，例如作为 Omer 期间晚间例行流程的一部分。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。相反，你需要提供要数算的日期和传统。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中数算 Omer：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Jewish Calendar: Count the Omer**。
6. 选择 **Nusach**，并可选择设置 **Date**、**After sunset** 和 **Language**。
7. 选择 **Save**。

### 用户界面中的选项

- **`Date`**（可选）：要数算 Omer 的日期。默认为今天。
- **`After sunset`**（可选）：对给定日期使用下一个希伯来历日（从日落开始）。如果日期为空，则忽略此选项。默认为开启。
- **`Nusach`**（必需）：数算 Omer 所用的 nusach（传统）。可选 Sfarad、Ashkenaz、Adot Mizrah 或 Italian。
- **`Language`**（可选）：数算 Omer 所用的语言。支持的语言为英语、希伯来语和法语。默认为希伯来语。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `jewish_calendar.count_omer`。由于此动作会返回数据，请使用 `response_variable` 来捕获结果。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: jewish_calendar.count_omer
  data:
    nusach: sfarad
    date: "2025-05-20"
    language: en
  response_variable: omer
```

</details>

这会数算给定日期的 Omer，并将结果存储在 `omer` 变量中。

### YAML 中的选项

- **`date`**（`date`，可选）：要数算 Omer 的日期。默认为今天。
- **`after_sunset`**（`boolean`，可选，默认 `true`）：对给定日期使用下一个希伯来历日（从日落开始）。 如果日期为空，则忽略此选项。
- **`nusach`**（`string`，必需，默认 `sfarad`）：数算 Omer 所用的 nusach（传统）。可选 `sfarad`、 `ashkenaz`、`adot_mizrah` 或 `italian`。
- **`language`**（`string`，可选，默认 `he`）：数算 Omer 所用的语言。支持的值为 `en`、`he` 和 `fr`。默认为希伯来语。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

此动作返回以下数据：

- `message`：数算 Omer 的用语。如果给定日期没有 Omer 计数，则为空。
- `weeks`：已数算的完整周数。
- `days`：超出完整周数的天数。
- `total_days`：已数算的总天数。

对于上面的示例，响应类似于：

<details>
<summary>示例 YAML 配置</summary>

```yaml
output: |
  message: >-
    Today is the thirty-seventh day, which are five weeks and two days of the
    Omer
  weeks: 5
  days: 2
  total_days: 37
```

</details>

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 用希伯来语数算今天的 Omer

对于最简调用，只需提供必需的 nusach。如果不提供日期，此动作会数算当前的希伯来历日（会考虑当前时间相对于日落的位置），并默认以希伯来语返回文本。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: jewish_calendar.count_omer
  data:
    nusach: sfarad
  response_variable: omer
```

</details>

这将返回类似于以下的响应：

<details>
<summary>示例 YAML 配置</summary>

```yaml
output: |
  message: היום ארבעה עשר יום שהם שני שבועות לעומר
  weeks: 2
  days: 0
  total_days: 14
```

</details>

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

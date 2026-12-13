---
title: 向 Google 表格追加数据
action: google_sheets.append_sheet
domain: google_sheets
description: 向 Google Sheets 文档添加数据行。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - google_sheets.get_sheet
search: false
---

# 向 Google 表格追加数据

使用此操作向设置集成（integration）时创建的 Google Sheets 文档添加数据行。这对于存储来自 Home Assistant 的数据以供进一步处理非常方便，例如随时间记录能源使用情况。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化（automation）或脚本（script）中追加数据：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Google Sheets: Append data to Google sheet**。
6. 在 **Integration** 下，选择要添加到的 **Sheet**。
7. 可选：设置 **Worksheet** 以及是否添加 **Created** 列。
8. 设置要追加的 **Data**。
9. 选择 **Save**。

此操作不支持目标。您需要通过 **Config entry** 字段选择文档，而不是选择区域（area）、设备（device）、实体（entity）或标签。

### UI 中的选项

- **`Config entry`**（必需）：要添加到的 Google Sheets 文档。
- **`Worksheet`**（可选）：工作表的名称。默认为文档中的第一个工作表。
- **`Add created column`**（可选）：是否在追加的数据中添加一个包含日期和时间的 `created` 列。
- **`Data`**（必需）：要追加的数据。为单行提供一个映射，或为多行提供映射列表。每个映射的键将成为列名。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此操作称为 `google_sheets.append_sheet`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: google_sheets.append_sheet
  data:
    config_entry: 1b4a46c6cba0677bbfb5a8c53e8618b0
    worksheet: "Car Charging"
    add_created_column: false
    data:
      Date: "{{ now().strftime('%-d-%b-%y') }}"
      KWh: "{{ states('input_number.car_charging_kwh') | float(0) }}"
      Cost: "{{ states('input_number.car_charging_cost') | float(0) }}"
```

</details>

这将追加一行包含日期、能源和费用的数据。

### YAML 中的选项

- **`config_entry`**（`string`，必需）：要添加到的 Google Sheets 文档。
- **`worksheet`**（`string`，可选）：工作表的名称。默认为文档中的第一个工作表。
- **`add_created_column`**（`boolean`，可选，默认 `true`）：是否在追加的数据中添加一个包含日期和时间的 `created` 列。
- **`data`**（`map`，必需）：要追加的数据。为单行提供一个映射，或为多行提供映射列表。每个映射的键将成为列名。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

### 自动化：一次追加多行

您可以通过将映射列表作为数据传入，在一次调用中追加多行。

<details>
<summary>追加多行的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: google_sheets.append_sheet
  data:
    config_entry: 1b4a46c6cba0677bbfb5a8c53e8618b0
    worksheet: "Car Charging"
    data:
      - Item: "Car 1 cost"
        Cost: "{{ states('input_number.car_1_charging_cost') | float(0) }}"
      - Item: "Car 2 cost"
        Cost: "{{ states('input_number.car_2_charging_cost') | float(0) }}"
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



- [从 Google 表格获取数据](/home-assistant/actions/google_sheets.get_sheet/)：从 Google Sheets 文档中检索数据行。

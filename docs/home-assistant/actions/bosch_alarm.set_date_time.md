---
title: 设置日期和时间
action: bosch_alarm.set_date_time
domain: bosch_alarm
description: 在 Bosch 报警主机上设置日期和时间。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 设置日期和时间

使用此动作在您的 Bosch 报警主机上设置日期和时间。当您不提供日期和时间时，将使用您 Home Assistant 实例当前的日期和时间。

这非常方便，可以让主机上的时钟保持同步，例如通过自动化在停电后或按固定计划更新它。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置主机的日期和时间：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在别处调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Bosch Alarm: Set date & time**。
6. 选择要更新的主机的 **配置条目**。可选地，设置您想要的 **日期和时间**。
7. 选择 **保存**。

此动作不支持目标。在界面中，您不会被提示选择区域、设备、实体或标签。

### 界面中的选项

- **`Config entry`**（必需）：要更新的 Bosch 报警主机。
- **`Date & time`**（可选）：要设置的日期和时间。未提供时，使用当前的日期和时间。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作引用为 `bosch_alarm.set_date_time`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: bosch_alarm.set_date_time
  data:
    config_entry_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
    datetime: "2025-05-01T12:00:00"
```

</details>

这会将所选主机的日期和时间设置为给定的值。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要更新的 Bosch 报警主机。
- **`datetime`**（`string`，可选）：要设置的日期和时间。假定使用您 Home Assistant 实例的时区。 未提供时，使用当前的日期和时间。

## 须知

- 当您不提供日期和时间时，将使用您 Home Assistant 实例当前的日期和时间。
- 对于您提供的值，假定使用您 Home Assistant 实例的时区。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：保持主机时钟同步

Bosch 报警主机可能会随时间漂移。此自动化每晚将主机时钟重新同步到您的 Home Assistant 时间，因此主机始终显示正确的日期和时间。由于未提供日期和时间，因此使用当前的 Home Assistant 时间。

- **触发器**：时间
  - **在时间**：`04:00`
- **动作**：Bosch Alarm: Set date & time

<details>
<summary>每晚同步主机时钟的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Sync Bosch alarm panel clock"
  triggers:
    - trigger: time
      at: "04:00:00"
  actions:
    - action: bosch_alarm.set_date_time
      data:
        config_entry_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

---
title: 创建度假模式
action: ecobee.create_vacation
domain: ecobee
description: 在所选的 ecobee 温控器上创建度假模式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - ecobee.delete_vacation
  - ecobee.resume_program
search: false
---

# 创建度假模式

**ecobee: 创建度假模式**动作会在所选的 ecobee 温控器上创建一个度假模式。

度假模式会在设定的时间段内将温控器保持在您选择的制冷和制热温度，当您离家一段时间时非常实用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中创建度假模式：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **ecobee: 创建度假模式**。
6. 选择要在其上创建度假模式的**实体（entity）**，输入**度假名称**，并设置**制冷温度**和**制热温度**。可选地，设置开始和结束日期与时间、风扇模式以及风扇每小时最短运行时间。
7. 选择**保存**。

### UI 中的选项

- **`Entity`**（必需）：要在其上创建度假模式的 ecobee 温控器。
- **`Vacation name`**（必需）：要创建的度假模式的名称。它在温控器上必须唯一。
- **`Cool temperature`**（必需）：度假期间的制冷温度。
- **`Heat temperature`**（必需）：度假期间的制热温度。
- **`Start date`**（可选）：度假开始的日期，格式为 YYYY-MM-DD。如果省略，度假模式将立即开始。
- **`Start time`**（可选）：度假开始的时间，使用温控器的本地时间，格式为 24 小时制 HH:MM:SS。
- **`End date`**（可选）：度假结束的日期，格式为 YYYY-MM-DD。如果省略，度假模式将持续 14 天。
- **`End time`**（可选）：度假结束的时间，使用温控器的本地时间，格式为 24 小时制 HH:MM:SS。
- **`Fan mode`**（可选）：度假期间的风扇模式，可以是 `auto` 或 `on`。
- **`Fan minimum on time`**（可选）：度假期间风扇每小时运行的最短分钟数，范围为 0 到 60。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `ecobee.create_vacation`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: ecobee.create_vacation
  data:
    entity_id: climate.living_room
    vacation_name: "Skiing"
    cool_temp: 25
    heat_temp: 19
```

</details>

这会在 `climate.living_room` 上创建一个名为 `Skiing` 的度假模式，立即开始并持续 14 天。

### YAML 中的选项

- **`entity_id`**（`string`，必需）：要在其上创建度假模式的 ecobee 温控器。
- **`vacation_name`**（`string`，必需）：要创建的度假模式的名称。它在温控器上必须唯一。
- **`cool_temp`**（`float`，必需）：度假期间的制冷温度。
- **`heat_temp`**（`float`，必需）：度假期间的制热温度。
- **`start_date`**（`string`，可选）：度假开始的日期，格式为 YYYY-MM-DD。如果省略，度假模式将 立即开始。
- **`start_time`**（`time`，可选）：度假开始的时间，使用温控器的本地时间，格式为 24 小时制 HH:MM:SS。
- **`end_date`**（`string`，可选）：度假结束的日期，格式为 YYYY-MM-DD。如果省略，度假模式 将持续 14 天。
- **`end_time`**（`time`，可选）：度假结束的时间，使用温控器的本地时间，格式为 24 小时制 HH:MM:SS。
- **`fan_mode`**（`string`，可选，默认 `auto`）：度假期间的风扇模式，可以是 `auto` 或 `on`。
- **`fan_min_on_time`**（`integer`，可选，默认 `0`）：度假期间风扇每小时运行的最短分钟数，范围为 0 到 60。

## 了解更多

- 开始和结束日期与时间只有在全部一起指定时才会生效。如果省略它们，度假模式将立即开始并持续 14 天，除非您提前删除它。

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



- [删除假期](/home-assistant/actions/ecobee.delete_vacation/)：删除所选 ecobee 温控器上的假期。




- [恢复程序](/home-assistant/actions/ecobee.resume_program/)：恢复 ecobee 温控器上已编程的时间表。

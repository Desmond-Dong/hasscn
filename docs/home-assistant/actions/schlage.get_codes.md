---
title: 获取 PIN 码
action: schlage.get_codes
domain: schlage
response: required
description: 返回存储在 Schlage 锁上的所有 PIN 码。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - schlage.add_code
  - schlage.delete_code
search: false
---

# 获取 PIN 码

使用此动作可以检索存储在 Schlage 锁上的所有 PIN 码。例如，你可以在添加或删除某个 PIN 码之前，用它来查看当前设置了哪些 PIN 码。

此动作以[响应数据](/home-assistant/docs/automation/action/#action-response-data)的形式返回结果，并且不会对锁进行任何更改。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中获取 PIN 码：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择 Schlage 锁。
6. 在该目标显示的动作中，在 **Schlage** 下，选择 **获取 PIN 码**。
7. 选择 **保存**。

### 界面中的选项

除了目标之外，此动作没有其他附加选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `schlage.get_codes`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: schlage.get_codes
  target:
    entity_id: lock.front_door
  response_variable: codes
```

</details>

这会将 `lock.front_door` 的 PIN 码存储在名为 `codes` 的变量中。

### YAML 中的选项

除了目标之外，此动作没有其他附加 YAML 选项。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 lock 实体 运行动作。

- **实体**：一个特定的 lock 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 lock 实体。
- **区域**：某个房间或区域中的所有 lock 实体。
- **楼层**：某个楼层上的所有 lock 实体。
- **标签**：共享某个标签的所有 lock 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 lock 实体。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

此动作会为每个目标锁返回结果，以实体 ID 为键。对于每把锁，它返回一个以唯一代码标识符为键的已存储 PIN 码映射。每个 PIN 码包含以下字段：

- **name**：PIN 码的名称。
- **code**：PIN 值。
- **access_code_id**：唯一的访问代码标识符。
- **schedule**：此 PIN 的时间表，永久 PIN 为 `null`。

```yaml
lock.front_door:
  93ab517c-0000-0000-0000-000000000000:
    name: Example Person
    code: "3333"
    access_code_id: "93ab517c-0000-0000-0000-000000000000"
    schedule: null
  82958b77-0000-0000-0000-000000000000:
    name: Guest
    code: "1234"
    access_code_id: "82958b77-0000-0000-0000-000000000000"
    schedule:
      type: temporary
      start_datetime: "2026-09-01T15:00:00+00:00"
      end_datetime: "2026-09-01T16:00:00+00:00"
```

### 时间表格式

`schedule` 字段描述 PIN 何时处于活动状态。对于永久 PIN，它为 `null`，否则为以下几种形式之一：

**临时**：通过 `start_datetime` 和 `end_datetime` 字段设置：

```json
{
  "type": "temporary",
  "start_datetime": "2026-09-01T15:00:00+00:00",
  "end_datetime": "2026-09-01T16:00:00+00:00"
}
```

**循环**：通过 Schlage 应用设置的单个循环时间表：

```json
{
  "type": "recurring",
  "days_of_week": {
    "sun": false,
    "mon": true,
    "tue": true,
    "wed": true,
    "thu": true,
    "fri": true,
    "sat": false
  },
  "start_time": "08:00:00",
  "end_time": "17:00:00"
}
```

循环时间表包含以下字段：

- **days_of_week**：每周每天一个布尔值，表示该时间表在当天是否处于活动状态。
- **start_time**：时间表每天开始的时间，格式为 `HH:MM:SS` 的字符串。
- **end_time**：时间表每天结束的时间，格式为 `HH:MM:SS` 的字符串。

**多重循环**：两个时间窗口，同样通过 Schlage 应用设置：

```json
{
  "type": "multi_recurring",
  "windows": [
    {
      "days_of_week": {
        "sun": false,
        "mon": true,
        "tue": true,
        "wed": true,
        "thu": true,
        "fri": true,
        "sat": false
      },
      "start_time": "08:00:00",
      "end_time": "12:00:00"
    },
    {
      "days_of_week": {
        "sun": false,
        "mon": true,
        "tue": true,
        "wed": true,
        "thu": true,
        "fri": true,
        "sat": false
      },
      "start_time": "13:00:00",
      "end_time": "17:00:00"
    }
  ]
}
```

多重循环（multi_recurring）时间表中的每个窗口使用与循环时间表相同的字段。

循环和多重循环时间表通过 Schlage 应用配置，无法通过 Home Assistant 服务动作设置。

## 注意事项

- 只有管理员才能运行此动作。自动化仍然可以运行它，但由非管理员用户启动的脚本则不行。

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



- [添加 PIN 码](/home-assistant/actions/schlage.add_code/)：向 Schlage 门锁添加 PIN 码。




- [删除 PIN 码](/home-assistant/actions/schlage.delete_code/)：从 Schlage 门锁中删除一个 PIN 码。

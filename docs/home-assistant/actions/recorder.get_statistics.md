---
title: 获取 Recorder 统计数据
action: recorder.get_statistics
domain: recorder
response: required
description: 获取一个或多个实体的长期统计数据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - recorder.get_history
  - recorder.purge
  - recorder.purge_entities
  - recorder.enable
  - recorder.disable
search: false
---

# 获取 Recorder 统计数据

使用此动作获取一个或多个实体在一段时间内的长期统计数据，例如平均值、最小值、最大值或总和。当自动化或脚本需要历史数值时，这非常实用，例如比较本周与上周的能源使用量。

只有拥有管理员权限的用户才能运行此动作。

:::note
统计数据仅适用于存储长期统计的实体。对于其他实体（或要获取原始状态变化），请改用 [`recorder.get_history`](/home-assistant/actions/recorder.get_history/)。
:::

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取统计数据：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在动作列表中，搜索并选择 **Recorder: Get Recorder statistics**。
6. 设置您想要使用的选项。
7. 选择 **Save**。

### UI 中的选项

- **`Statistic IDs`**：要返回统计数据的实体或统计项。
- **`Start time`**：返回统计数据的起始时间。
- **`End time`**（可选）：返回统计数据的结束时间。如果省略，则返回从起始时间开始的所有统计数据。
- **`Period`**：对统计数据分组的时间周期。可选值：5minute、hour、day、week、month 或 year。
- **`Types`**：要返回的数值类型。可选一个或多个：change、last_reset、max、mean、min、state 或 sum。
- **`Units`**（可选）：可选的单位转换映射。为每个设备类别提供一个目标单位，以便将统计数据从数据库中存储的单位进行转换。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `recorder.get_statistics`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: recorder.get_statistics
  data:
    statistic_ids:
      - sensor.energy_meter
      - sensor.water_usage
    start_time: "2025-06-10 00:00:00"
    end_time: "2025-06-11 23:00:00"
    period: hour
    types:
      - sum
      - mean
    units:
      energy: kWh
      volume: L
  response_variable: consumption_stats
```

</details>

### YAML 中的选项

- **`statistic_ids`**（`list`，必需）：要返回统计数据的实体或统计项。
- **`start_time`**（`string`，必需）：返回统计数据的起始时间，例如 2025-06-10 00:00:00。
- **`end_time`**（`string`，可选）：返回统计数据的结束时间。如果省略，则返回从起始时间开始的所有统计数据。
- **`period`**（`string`，必需）：对统计数据分组的时间周期。可选值：5minute、hour、day、week、month 或 year。
- **`types`**（`list`，必需）：要返回的数值类型。可选一个或多个：change、last_reset、max、mean、min、state 或 sum。
- **`units`**（`map`，可选）：可选的单位转换映射。为每个设备类别提供一个目标单位，以便将统计数据从数据库中存储的单位进行转换。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

此动作返回按您请求的每个统计 ID 为键的统计数据。每个统计项包含一个周期列表。每个周期始终包含开始和结束时间，以及您请求的数值类型：

- `start`：周期的开始时间。
- `end`：周期的结束时间。
- `change`：周期内的数值变化量。
- `last_reset`：数值上次重置的时间，适用于计量类数值。
- `max`：周期内的最高值。
- `mean`：周期内的平均值。
- `min`：周期内的最低值。
- `state`：该周期记录的状态。
- `sum`：周期结束时的累计总量。

响应的简化示例如下：

```yaml
statistics:
  sensor.energy_meter:
    - start: "2025-06-10T00:00:00+00:00"
      end: "2025-06-10T01:00:00+00:00"
      sum: 1234.5
      mean: 0.42
    - start: "2025-06-10T01:00:00+00:00"
      end: "2025-06-10T02:00:00+00:00"
      sum: 1236.1
      mean: 0.39
```

## 其他须知

- 只有存储长期统计的实体才会返回数据。如果实体没有统计数据，则不会包含在响应中。对于其他实体（或要获取原始状态变化），请改用 [`recorder.get_history`](/home-assistant/actions/recorder.get_history/)。
- 您在 **Types** 中设置的数值类型决定了每个周期包含哪些字段，此外始终包含开始和结束时间。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
















## 相关动作

探索相关动作：



- [获取 Recorder 历史记录](/home-assistant/actions/recorder.get_history/)：检索一个或多个实体的状态历史记录。




- [清理 Recorder 数据库](/home-assistant/actions/recorder.purge/)：从 Recorder 数据库中清理旧数据。




- [清除 Recorder 实体](/home-assistant/actions/recorder.purge_entities/)：删除特定实体、域或匹配模式所对应的已记录数据。




- [启用 Recorder](/home-assistant/actions/recorder.enable/)：恢复将事件和状态变化记录到数据库。




- [禁用 Recorder](/home-assistant/actions/recorder.disable/)：停止将事件和状态变更记录到数据库中。

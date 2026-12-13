---
title: 获取 Recorder 历史记录
action: recorder.get_history
domain: recorder
description: 检索一个或多个实体的状态历史记录。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - recorder.get_statistics
  - recorder.purge
  - recorder.purge_entities
  - recorder.enable
  - recorder.disable
search: false
---

# 获取 Recorder 历史记录

使用此动作可以检索一个或多个实体在一段时间内的已记录状态历史。当自动化或脚本需要原始的历史状态转换时，这非常有用，例如用于检测序列、计算持续时间，或基于过去的状态应用自定义逻辑。

此动作将结果返回到响应变量中，您可以在同一自动化或脚本的后续步骤中使用它。

只有拥有管理员权限的用户才能运行此动作。

:::note
历史记录从 recorder 数据库中检索，并受您的 recorder 保留期限限制（[`purge_keep_days`](/home-assistant/integrations/recorder/#purge_keep_days)，默认为 10 天）。
:::

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取历史记录：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 从动作列表中搜索并选择 **Get Recorder history**。
6. 设置您想要使用的选项。
7. 在 **Response variable** 中，输入一个变量名来存储结果，例如 `entity_history`。
8. 选择 **Save**。

### UI 中的选项

- **`Entities`**：要返回历史记录的实体。
- **`Start time`**：返回历史记录的时间段的开始时间。
- **`End time`**（可选）：返回历史记录的时间段的结束时间。如果省略，则返回从开始时间起的所有历史记录。
- **`Allow truncation`**（可选）：当实体超过已记录状态更改的限制时，截断返回的历史记录而不是引发错误。该限制适用于已记录的状态更改，而不是返回的片段。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `recorder.get_history`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: recorder.get_history
  data:
    entity_id:
      - input_boolean.away_mode
      - sensor.hvac_action
    start_time: "2025-10-06 11:00:00"
    end_time: "2025-10-06 12:00:00"
  response_variable: entity_history
```

</details>

### YAML 中的选项

- **`entity_id`**（`list`，必需）：要返回历史记录的实体 ID。
- **`start_time`**（`string`，必需）：历史记录查询的开始时间，例如 2025-10-06 11:00:00。必须是过去的时间。
- **`end_time`**（`string`，可选）：历史记录查询的结束时间。如果省略，则返回从开始时间起的所有历史记录。
- **`allow_truncation`**（`boolean`，可选，默认 `false`）：当实体超过已记录状态更改的限制时，截断返回的历史记录而不是引发错误。该限制适用于已记录的状态更改，而不是返回的片段。

## 响应数据

此动作返回一个嵌套的 `history` 映射，其中仅包含有可用已记录历史的实体和时间跨度。每个实体包含一个状态片段列表：

- `start`：状态片段的开始时间戳（ISO 8601 UTC）。
- `end`：状态片段的结束时间戳（ISO 8601 UTC）。
- `state`：此片段期间的状态值。

当启用 `allow_truncation: true` 时，响应还会包含一个 `truncated` 列表，其中包含其已记录历史被截断的实体的实体 ID（如果没有实体被截断，则为空列表）。

响应示例如下：

```yaml
history:
  input_boolean.away_mode:
    - start: "2025-10-06T11:00:00+00:00"
      end: "2025-10-06T11:02:30.052671+00:00"
      state: "off"
    - start: "2025-10-06T11:02:30.052671+00:00"
      end: "2025-10-06T12:00:00+00:00"
      state: "on"
  sensor.hvac_action:
    - start: "2025-10-06T11:00:00+00:00"
      end: "2025-10-06T12:00:00+00:00"
      state: "idle"
```

## 须知

- 连续重复状态：在 Home Assistant 重启或频繁的传感器报告期间记录的连续重复状态值会被合并为一个连续的状态跨度。
- 时间戳钳制：如果实体在 `start_time` 之前就已建立状态，其 `start` 时间戳会被钳制为 `start_time`，以便所有返回的片段都整齐地落在请求的时间窗口内。
- 限制与截断：每个实体的上限为 1,000 条记录。为防止自动化在部分数据上静默运行，如果数据库查询超过 1,000 条已记录更改，此动作默认会引发错误。当设置 `allow_truncation: true` 时，结果会在限制处被截断，这可能仅覆盖请求时间窗口的较早部分，并且在合并重复状态后导致少于 1,000 个片段。
- 强制更新：使用 [`force_update`](https://contributors.home-assistant.io/core/entities/state-updates/#force-update) 的实体在每次更新时都会记录一行，即使其状态没有变化。它们会比其返回的历史记录所显示的更早达到限制，这可能导致返回的片段远少于 1,000 个。
- 属性：仅返回状态值；不包含状态属性。
- 统计数据与状态历史：要检索周期性聚合的统计数据（例如最小值、最大值、平均值或总和）而不是原始状态转换，请改用 [`recorder.get_statistics`](/home-assistant/actions/recorder.get_statistics/) 动作。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
















## 相关动作

探索相关动作：



- [获取 Recorder 统计数据](/home-assistant/actions/recorder.get_statistics/)：获取一个或多个实体的长期统计数据。




- [清理 Recorder 数据库](/home-assistant/actions/recorder.purge/)：从 Recorder 数据库中清理旧数据。




- [清除 Recorder 实体](/home-assistant/actions/recorder.purge_entities/)：删除特定实体、域或匹配模式所对应的已记录数据。




- [启用 Recorder](/home-assistant/actions/recorder.enable/)：恢复将事件和状态变化记录到数据库。




- [禁用 Recorder](/home-assistant/actions/recorder.disable/)：停止将事件和状态变更记录到数据库中。

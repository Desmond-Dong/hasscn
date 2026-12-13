---
title: 清理 Recorder 数据库
action: recorder.purge
domain: recorder
description: 从 Recorder 数据库中清理旧数据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - recorder.purge_entities
  - recorder.enable
  - recorder.disable
  - recorder.get_statistics
search: false
---

# 清理 Recorder 数据库

使用此动作从 Recorder 数据库中清理旧数据。它会删除早于您保留天数的活动和状态变更，这有助于控制数据库的大小。当您想释放空间或控制增长时，这非常实用，例如定期运行清理。

只有拥有管理员权限的用户才能运行此动作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中清理数据库：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 从动作列表中，搜索并选择 **Recorder: Purge Recorder database**。
6. 设置您想要使用的选项。
7. 选择 **Save**。

### UI 中的选项

- **`Days to keep`**（可选）：要保留的历史记录天数，从今天往前计算。例如，值为 7 表示保留最近一周并删除更早的所有内容。如果省略，Recorder 将使用其配置中设置的天数。
- **`Repack`**（可选）：重写整个数据库以尝试释放磁盘空间。这是一项繁重的操作，可能会导致运行变慢，并在运行期间临时占用更多磁盘空间。
- **`Apply filter`**（可选）：在基于时间的清理之外，还应用 Recorder 配置中的实体和活动过滤器。适用于删除误记录的数据。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `recorder.purge`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: recorder.purge
  data:
    keep_days: 7
```

</details>

### YAML 中的选项

- **`keep_days`**（`integer`，可选）：要保留的历史记录天数，从今天往前计算。例如，值为 7 表示保留最近一周并删除更早的所有内容。如果省略，Recorder 将使用其配置中设置的天数。
- **`repack`**（`boolean`，可选，默认 `false`）：重写整个数据库以尝试释放磁盘空间。这是一项繁重的操作，可能会导致运行变慢，并在运行期间临时占用更多磁盘空间。
- **`apply_filter`**（`boolean`，可选，默认 `false`）：在基于时间的清理之外，还应用 Recorder 配置中的实体和活动过滤器。适用于删除误记录的数据。

## 值得了解

- 清理不会立即减少磁盘占用，但会显著减缓后续增长。要回收磁盘空间，请使用 **Repack** 选项，但请注意这是一项繁重的操作。
- 要删除特定实体、域或模式的数据，而不是基于时间的清理，请使用 [Purge Recorder entities](/home-assistant/actions/recorder.purge_entities/) 动作。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::













## 相关动作

探索相关动作：



- [清除 Recorder 实体](/home-assistant/actions/recorder.purge_entities/)：删除特定实体、域或匹配模式所对应的已记录数据。




- [启用 Recorder](/home-assistant/actions/recorder.enable/)：恢复将事件和状态变化记录到数据库。




- [禁用 Recorder](/home-assistant/actions/recorder.disable/)：停止将事件和状态变更记录到数据库中。




- [获取 Recorder 统计数据](/home-assistant/actions/recorder.get_statistics/)：获取一个或多个实体的长期统计数据。

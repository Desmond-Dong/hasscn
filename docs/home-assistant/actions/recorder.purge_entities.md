---
title: 清除 Recorder 实体
action: recorder.purge_entities
domain: recorder
description: 删除特定实体、域或匹配模式所对应的已记录数据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - recorder.purge
  - recorder.enable
  - recorder.disable
  - recorder.get_statistics
search: false
---

# 清除 Recorder 实体

使用此动作可以删除特定实体、整个域，或匹配某个模式的实体所对应的已记录数据。当少数频繁更新的实体占据了数据库的大部分空间时（例如每隔几秒就上报一次数据的传感器），此动作非常实用，您可以在不影响其他数据的情况下清除它们的历史记录。

您必须至少提供 entities、domains 或 entity globs 选项中的一项。

只有拥有管理员权限的用户才能运行此动作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中清除实体：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在动作列表中，搜索并选择 **Recorder: Purge Recorder entities**。
6. 设置您想要使用的选项。
7. 选择 **保存**。

### 界面中的选项

- **`Entities to remove`**（可选）：要从数据库中删除其数据的实体。
- **`Domains to remove`**（可选）：要从数据库中删除其全部数据的域，例如 sun。
- **`Entity globs to remove`**（可选）：用于选择要删除其数据的实体的 Glob 模式，例如 sensor.weather_*。
- **`Days to keep`**（可选）：匹配数据要保留的历史记录天数，从今天往前计算。默认值 0 天表示立即删除所有匹配的数据。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `recorder.purge_entities`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: recorder.purge_entities
  data:
    entity_id: sensor.power_sensor_0
```

</details>

### YAML 中的选项

- **`entity_id`**（`list`，可选）：要从数据库中删除其数据的实体。
- **`domains`**（`list`，可选）：要从数据库中删除其全部数据的域，例如 sun。
- **`entity_globs`**（`list`，可选）：用于选择要删除其数据的实体的 Glob 模式，例如 sensor.weather_*。
- **`keep_days`**（`integer`，可选，默认 `0`）：匹配数据要保留的历史记录天数，从今天往前计算。默认值 0 天表示立即删除所有匹配的数据。

## 了解更多

- 您必须至少提供 `entity_id`、`domains` 或 `entity_globs` 中的一项。您可以组合使用它们，以精确选择要删除的内容。
- 若要根据时间而非特定实体来清理整个数据库，请使用 [清除 Recorder 数据库](/home-assistant/actions/recorder.purge/) 动作。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：每晚删除频繁上报的传感器的数据

如果某个传感器上报非常频繁并占满了您的数据库，您可以按计划删除其较旧的数据。此示例每天 04:15 删除 `sensor.power_sensor_0` 超过 5 天的历史记录。

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Purge noisy power sensor"
  triggers:
    - trigger: time
      at: "04:15:00"
  actions:
    - action: recorder.purge_entities
      data:
        keep_days: 5
        entity_id: sensor.power_sensor_0
```

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::













## 相关动作

探索相关动作：



- [清理 Recorder 数据库](/home-assistant/actions/recorder.purge/)：从 Recorder 数据库中清理旧数据。




- [启用 Recorder](/home-assistant/actions/recorder.enable/)：恢复将事件和状态变化记录到数据库。




- [禁用 Recorder](/home-assistant/actions/recorder.disable/)：停止将事件和状态变更记录到数据库中。




- [获取 Recorder 统计数据](/home-assistant/actions/recorder.get_statistics/)：获取一个或多个实体的长期统计数据。

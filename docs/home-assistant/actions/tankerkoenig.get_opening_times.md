---
title: 获取营业时间
action: tankerkoenig.get_opening_times
domain: tankerkoenig
description: 获取加油站的营业时间及其临时变更。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 获取营业时间

**Tankerkoenig: 获取营业时间** 动作会从 [tankerkoenig.de](https://www.tankerkoenig.de/) 获取一个或多个加油站的常规营业时间，以及临时变更，例如节假日期间的停业。

当你希望仪表盘、自动化或脚本显示加油站的开门或关门时间（而不只是当前是否营业）时，这会很有用。后者已由 `Status` 二元传感器涵盖。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 binary_sensor 实体 运行动作。

- **实体**：一个特定的 binary_sensor 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 binary_sensor 实体。
- **区域**：某个房间或区域中的所有 binary_sensor 实体。
- **楼层**：某个楼层上的所有 binary_sensor 实体。
- **标签**：共享某个标签的所有 binary_sensor 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 binary_sensor 实体。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取营业时间：

1. 转到 [![Open **设置** > **自动化和场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们在别处调用它们时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Tankerkoenig: 获取营业时间**。
6. 选择每个加油站的 `Status` 二元传感器作为目标。
7. 在 **响应变量** 字段中，输入一个用于存储营业时间的名称，例如 `opening_times`。你将在后续步骤中使用此名称来读取营业时间。
8. 选择 **保存**。

### UI 中的选项

除目标外，此动作没有其他选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作引用为 `tankerkoenig.get_opening_times`。由于此动作会返回数据，请使用 `response_variable` 来捕获结果。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: tankerkoenig.get_opening_times
  target:
    entity_id: binary_sensor.my_favorite_gas_station_status
  response_variable: opening_times
```

</details>

这会获取加油站的营业时间，并将其存储在 `opening_times` 变量中。

### YAML 中的选项

除目标外，此动作没有其他 YAML 选项。

## 响应数据

响应是目标 `Status` 二元传感器的映射，每个都包含以下字段：

- `opening_times`：常规营业时间。每个条目包含 `days`、`start_time` 和 `end_time`。全天 24 小时营业的加油站会返回单个条目，其中 `days` 为 `Mo-So`、`start_time` 为 `00:00:00`、`end_time` 为 `23:59:59`。没有任何已知营业时间的加油站会返回空列表。
- `overrides`：常规营业时间的临时变更，例如节假日期间的停业或某一天的不同营业时段，以 Tankerkönig 提供的文本形式给出。没有变更时为空。

响应类似于以下内容：

<details>
<summary>示例 YAML 配置</summary>

```yaml
output: |
  binary_sensor.my_favorite_gas_station_status:
    opening_times:
      - days: Mo-Fr
        start_time: "06:00:00"
        end_time: "22:00:00"
      - days: Sa-So
        start_time: "08:00:00"
        end_time: "20:00:00"
    overrides:
      - "24.12.2026, 14:00:00 - 26.12.2026, 23:59:00: geschlossen"
```

</details>

## 须知

- 为了保持在 API 限制范围内，营业时间最多每小时从 Tankerkönig 获取一次。在该小时内，动作会返回已存储的营业时间，而不会联系 Tankerkönig。
- 一旦已存储的营业时间超过一小时，动作会重新获取它们。如果此时无法访问 Tankerkönig，动作会失败并报错，而不是返回较旧的营业时间。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

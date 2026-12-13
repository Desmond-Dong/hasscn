---
title: 自定义清扫
action: neato.custom_cleaning
domain: neato
description: 在 Neato Botvac 上启动一次自定义清扫。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 自定义清扫

使用此动作（action）可以在自动化或脚本中启动 Neato Botvac 的自定义清扫。您可以设置与 Neato 应用中相同的选项，例如清扫模式、导航模式、地图使用以及要清扫的特定区域。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本启动自定义清扫：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要启动的 Neato Botvac。
6. 在该目标显示的动作中，在 **Neato Botvac** 下，选择 **Custom cleaning**。
7. 可选：设置 **Mode**、**Navigation**、**Category** 和 **Zone** 选项。
8. 选择 **Save**。

### UI 中的选项

- **`Mode`**（可选）：清扫模式：`1` 为节能（eco），`2` 为强力（turbo）。默认为强力。
- **`Navigation`**（可选）：导航模式：`1` 为正常（normal），`2` 为额外呵护（extra care），`3` 为深度（deep）。默认为正常。深度清扫仅在 Botvac D7 上受支持。
- **`Category`**（可选）：是否使用持久化地图进行清扫（即禁行线）：`2` 为不使用地图，`4` 为使用地图。默认使用地图，如果未找到地图则回退为不使用地图。
- **`Zone`**（可选）：要清扫的区域的名称，与 Neato 应用中设置的名称一致。默认清扫整个房屋。仅在 Botvac D7 上受支持。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `neato.custom_cleaning`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: neato.custom_cleaning
  target:
    entity_id: vacuum.neato
  data:
    mode: 2
    navigation: 1
```

</details>

这将以正常导航启动一次强力清扫。

### YAML 中的选项

- **`mode`**（`integer`，可选，默认 `2`）：清扫模式：`1` 为节能（eco），`2` 为强力（turbo）。
- **`navigation`**（`integer`，可选，默认 `1`）：导航模式：`1` 为正常（normal），`2` 为额外呵护（extra care），`3` 为深度（deep）。深度清扫仅在 Botvac D7 上受支持。
- **`category`**（`integer`，可选，默认 `4`）：是否使用持久化地图进行清扫（即禁行线）：`2` 为不使用地图，`4` 为使用地图。如果未找到地图则回退为不使用地图。
- **`zone`**（`string`，可选）：要清扫的区域的名称，与 Neato 应用中设置的名称一致。默认清扫整个房屋。仅在 Botvac D7 上受支持。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 vacuum 实体 运行动作。

- **实体**：一个特定的 vacuum 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 vacuum 实体。
- **区域**：某个房间或区域中的所有 vacuum 实体。
- **楼层**：某个楼层上的所有 vacuum 实体。
- **标签**：共享某个标签的所有 vacuum 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 vacuum 实体。

## 须知

- 并非所有 Botvac 型号都支持所有选项。只有 Neato Botvac D7 支持 `zone` 选项和深度导航。
- 在 Neato 应用中为您的区域使用唯一的名称，以避免启动错误的区域。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

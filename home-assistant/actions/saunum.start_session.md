> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 开始会话

使用此动作以自定义时长、目标温度和风扇运行时长启动桑拿会话。它比气候（climate）实体提供更细粒度的控制，让您可以在一次调用中设置所有会话参数。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中启动桑拿会话：

1. 前往 [![Open 设置 > 自动化与场景 in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **那么执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Saunum: Start session**。
6. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您的 Saunum 气候实体。
7. 可选：设置 **时长**、**目标温度** 和 **风扇时长**。
8. 选择 **保存**。

### UI 中的选项

- **`Duration`**（可选）：桑拿会话运行的时长。默认为 2 小时。
- **`Target temperature`**（可选）：以摄氏度为单位的温度。必须在 40 到 100 之间。默认为 80。
- **`Fan duration`**（可选）：风扇运行的时长。默认为 10 分钟。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md) 和 [脚本](/home-assistant/docs/script/index.md)。

在 YAML 中，此动作引用为 `saunum.start_session`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: saunum.start_session
  target:
    entity_id: climate.saunum_leil
  data:
    duration:
      hours: 2
    target_temperature: 80
    fan_duration:
      minutes: 10
```

</details>

这将以 80°C 启动一个两小时的会话，风扇在前 10 分钟运行。

### YAML 中的选项

- **`duration`**（`time`，可选）：桑拿会话运行的时长。接受包含 `hours`、 `minutes` 和 `seconds` 键的时长对象。默认为 2 小时。
- **`target_temperature`**（`integer`，可选）：以摄氏度为单位的温度。必须在 40 到 100 之间。 默认为 80。
- **`fan_duration`**（`time`，可选）：风扇运行的时长。接受包含 `hours`、`minutes` 和 `seconds` 键的时长对象。默认为 10 分钟。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 climate 实体 运行动作。

- **实体**：一个特定的 climate 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 climate 实体。
- **区域**：某个房间或区域中的所有 climate 实体。
- **楼层**：某个楼层上的所有 climate 实体。
- **标签**：共享某个标签的所有 climate 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，你可以排除某个区域中的一个 climate 实体。

## 了解更多

- 当桑拿房门打开时，您无法启动桑拿会话。控制单元会作为安全措施阻止加热。

## 亲自试一试

准备好测试了吗？打开 [![Open Settings > Tools > Actions in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

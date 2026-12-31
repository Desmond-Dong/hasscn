> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 获取原始位置

使用此操作可检索 Ecovacs 吸尘器及其充电座的原始位置响应。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取原始位置：

1. 前往 [![Open 设置 > 自动化与场景 in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在其他对象调用它们时运行。
4. 在 **然后执行** 部分中，选择 **添加动作**。
5. 选择你想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择 Ecovacs 吸尘器。
6. 从该目标显示的动作中，在 **Ecovacs** 下，选择 **获取原始位置**。
7. 选择 **保存**。

### 界面中的选项

此操作在界面中没有其他选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md) 和 [脚本](/home-assistant/docs/script/index.md)。

在 YAML 中，将此操作称为 `ecovacs.raw_get_positions`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: ecovacs.raw_get_positions
  target:
    entity_id: vacuum.deebot_n8_plus
  response_variable: ecovacs_positions
```

</details>

这会检索 `vacuum.deebot_n8_plus` 的原始位置响应。

### YAML 中的选项

此操作除了目标之外没有其他 YAML 选项。你可以选择设置 `response_variable` 来存储响应。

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

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，你可以排除某个区域中的一个 vacuum 实体。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/index.md#action-response-data)。

该操作返回一个包含吸尘器和充电座位置的原始响应。确切的响应结构取决于吸尘器型号和固件。

响应在 `resp -> body -> data` 下包含坐标，如下所示：

```yaml
vacuum.deebot_n8_plus:
  ret: ok
  resp:
    header:
      pri: 1
      tzm: 480
      ts: "1717748487712"
      ver: 0.0.1
      fwVer: 1.2.0
      hwVer: 0.1.1
    body:
      code: 0
      msg: ok
      data:
        deebotPos:
          x: 1
          y: 5
          a: 85
          invalid: 0
        chargePos:
          - x: 5
            y: 9
            a: 85
            t: 1
            invalid: 0
        mid: "200465850"
  id: 5o81
  payloadType: j
```

## 注意事项

此操作主要在需要原始位置数据进行故障排除或自定义处理时有用。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 设置绝对位置

**Motionblinds：设置绝对位置** 动作可将 Motionblinds 窗帘移动到精确位置，对于支持倾斜功能的窗帘，还可以同时设置倾斜角度。

当你希望自动化将窗帘移动到精确位置时，这很有用，尤其是对于上开下开（Top Down Bottom Up，TDBU）窗帘，其位置是相对于窗户本身设置的。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 cover 实体 运行动作。

- **实体**：一个特定的 cover 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 cover 实体。
- **区域**：某个房间或区域中的所有 cover 实体。
- **楼层**：某个楼层上的所有 cover 实体。
- **标签**：共享某个标签的所有 cover 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，你可以排除某个区域中的一个 cover 实体。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置绝对位置：

1. 前往 [![Open 设置 > 自动化与场景 in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在其他对象调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Motionblinds：设置绝对位置**。
6. 选择 Motionblinds 窗帘，然后输入 **绝对位置** 及其他选项。
7. 选择 **保存**。

### UI 中的选项

- **`Absolute position`**（必需）：要移动到的位置，范围为 0 到 100。
- **`Tilt position`**（可选）：要移动到的倾斜位置，范围为 0 到 100。仅适用于支持倾斜功能的窗帘。
- **`Width`**（可选）：覆盖的宽度，范围为 0 到 100。仅适用于 TDBU Combined 实体。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md) 和 [脚本](/home-assistant/docs/script/index.md)。

在 YAML 中，将此动作称为 `motion_blinds.set_absolute_position`。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: motion_blinds.set_absolute_position
  target:
    entity_id: cover.blind
  data:
    absolute_position: 70
```

</details>

这会将所选窗帘移动到位置 `70`。

### YAML 中的选项

- **`absolute_position`**（`integer`，必需）：要移动到的位置，范围为 0 到 100。
- **`tilt_position`**（`integer`，可选）：要移动到的倾斜位置，范围为 0 到 100。仅适用于支持倾斜功能的 窗帘。
- **`width`**（`integer`，可选）：覆盖的宽度，范围为 0 到 100。仅适用于 TDBU Combined 实体。

## 须知

- 对于简单窗帘，此动作与 [`cover.set_cover_position`](/home-assistant/actions/cover.set_cover_position/index.md) 动作相同。
- 对于 TDBU 窗帘，绝对位置是相对于窗户的，因此 `0` 是窗户底部，`100` 是顶部。[`cover.set_cover_position`](/home-assistant/actions/cover.set_cover_position/index.md) 动作则使用相对于窗帘允许移动空间的缩放位置。
- 对于支持倾斜功能的窗帘，窗帘会先移动到新位置，然后调整其倾斜角度。依次使用单独的 [`cover.set_cover_position`](/home-assistant/actions/cover.set_cover_position/index.md) 和 [`cover.set_cover_tilt_position`](/home-assistant/actions/cover.set_cover_tilt_position/index.md) 动作会使窗帘在到达预期位置之前停下并倾斜。

## 亲自试一试

准备好测试了吗？打开 [![Open Settings > Tools > Actions in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在傍晚将窗帘设置为隐私位置

此自动化每天傍晚将上开下开窗帘移动到隐私位置，遮住窗户下半部分，同时让顶部保持敞开以透光。

- 触发器：太阳落下
- 动作：设置窗帘的绝对位置
  - 目标：卧室窗帘
  - 绝对位置：`40`

<details>
<summary>显示示例 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "傍晚隐私位置"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: motion_blinds.set_absolute_position
      target:
        entity_id: cover.bedroom_blind
      data:
        absolute_position: 40
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

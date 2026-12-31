> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 打开锁

**打开锁**（Open lock）动作可让您在自动化或脚本中打开受支持的锁的锁舌。当您希望 Home Assistant 在短暂、特定的时刻打开门时可以使用它，例如在确认来访者身份后放行。

**打开锁**与[解锁锁](/home-assistant/actions/lock.unlock/index.md)的区别在于：**打开锁**会在支持该功能的锁上打开门锁舌，而**解锁锁**只是将锁切换到已解锁状态。如果您希望门立即可推开，请使用**打开锁**。如果您只想解锁门，请使用[解锁锁](/home-assistant/actions/lock.unlock/index.md)。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中使用此动作：

1. 前往 [![Open 设置 > 自动化与场景 in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您要控制的对象。在**按目标**下（参见[目标](#targets)），选择您的锁所在的区域，例如您的前门或车库入口。您也可以选择楼层、设备、特定实体或标签。
6. 从该目标显示的动作中，选择**打开锁**。
7. _可选_：如果您的锁需要密码，请输入**密码**。
8. 选择**保存**。

### 用户界面中的选项

- **`Code`**（可选）：打开锁时使用的密码（如果您的锁需要密码）。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md) 和 [脚本](/home-assistant/docs/script/index.md)。

在 YAML 中，此动作写作 `lock.open`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lock.open
  target:
    entity_id: lock.front_door
```

</details>

这会打开 `lock.front_door` 的锁舌。

如果您的锁需要密码，请将其包含在 `data` 部分：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lock.open
  target:
    entity_id: lock.front_door
  data:
    code: "1234"
```

</details>

### YAML 中的选项

- **`code`**（`string`，可选）：打开锁时使用的密码（如果您的锁需要密码）。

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

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，你可以排除某个区域中的一个 lock 实体。

## 了解更多

- 此动作仅适用于支持开门或打开锁舌的锁。
- 有些锁需要密码，有些则不需要。
- 锁可能已由其集成配置了默认密码。

## 亲自试一试

准备好测试了吗？打开 [![Open Settings > Tools > Actions in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：到家时打开前门

如果您有一个支持开门的可上锁大门，Home Assistant 可以在您到达时打开它。此自动化会在您的人员实体变为“在家”时打开前门。

- **触发器**：状态改变
  - **实体**：Alex person
  - **变为**：Home
- **动作**：打开锁
  - **目标**：前门锁

<details>
<summary>到家时打开前门的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Open the front gate on arrival"
  triggers:
    - trigger: state
      entity_id: person.alex
      to: home
  actions:
    - action: lock.open
      target:
        entity_id: lock.front_gate
```

</details>

</details>

### 自动化：按下按钮后打开楼门

如果您使用用户创建的 辅助元素 来提供仪表盘按钮，则可以使用该辅助元素（helper）打开受支持的门。此自动化会在该辅助元素被打开时打开楼门。使用此示例前，请先单独创建该辅助元素。

- **触发器**：状态改变
  - **实体**：Open building door helper
  - **变为**：On
- **动作**：打开锁
  - **目标**：楼门锁

<details>
<summary>通过辅助元素开门的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Open the building door from a helper"
  triggers:
    - trigger: state
      entity_id: input_boolean.open_building_door
      to: "on"
  actions:
    - action: lock.open
      target:
        entity_id: lock.building_door
    - action: input_boolean.turn_off
      target:
        entity_id: input_boolean.open_building_door
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

## 相关动作

探索相关动作：

- [解锁门锁](/home-assistant/actions/lock.unlock/index.md)：解锁一个或多个门锁。

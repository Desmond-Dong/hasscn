> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 解锁门锁

**解锁门锁（Unlock lock）** 动作可让您从自动化或脚本中释放门锁。当您希望 Home Assistant 让人进门、为到家做好准备，或从紧急逃生路径中减少一个步骤时，可以使用它。

**解锁门锁** 与 [打开门锁](/home-assistant/actions/lock.open/index.md) 的区别在于：**解锁门锁** 只会将门锁变为已解锁状态，而 **打开门锁** 会在支持该功能的门锁上打开门闩。如果您想解锁门但不打开门闩，请使用 **解锁门锁**。如果您希望门可以直接推开，请使用 [打开门锁](/home-assistant/actions/lock.open/index.md)。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中使用此动作：

1. 转到 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建** 来新建一个。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见 [目标](#targets)），选择您的门锁所在的区域，例如前门或车库入口。您也可以选择楼层、设备、特定实体或标签。
6. 从该目标显示的动作中，选择 **解锁门锁**。
7. _可选_：如果您的门锁需要，请输入 **代码**。
8. 选择 **保存**。

### 界面中的选项

- **`代码`**（可选）：如果您的门锁需要，解锁门时使用的代码。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md) 和 [脚本](/home-assistant/docs/script/index.md)。

在 YAML 中，此动作称为 `lock.unlock`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lock.unlock
  target:
    entity_id: lock.front_door
```

</details>

这会解锁 `lock.front_door`。

如果您的门锁需要代码，请将其包含在 `data` 部分：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lock.unlock
  target:
    entity_id: lock.front_door
  data:
    code: "1234"
```

</details>

### YAML 中的选项

- **`code`**（`string`，可选）：如果您的门锁需要，解锁门时使用的代码。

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

## 注意事项

- 有些门锁需要代码，有些则不需要。
- 门锁的集成可能已经配置了默认代码。
- 要在支持的门锁上打开门闩而不仅仅是解锁，请使用 [打开](/home-assistant/actions/lock.open/index.md)。

## 亲自试一试

准备好测试了吗？打开 [![Open Settings > Tools > Actions in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：到家时解锁前门

如果您希望到家过程更顺畅，Home Assistant 可以在您到家时解锁前门。此自动化会在您的人员实体变为在家状态时解锁门。

- **触发器**：状态变化
  - **实体**：Alex 人员
  - **到**：在家
- **动作**：解锁门锁
  - **目标**：前门门锁

<details>
<summary>到家时解锁前门的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Unlock the front door on arrival"
  triggers:
    - trigger: state
      entity_id: person.alex
      to: home
  actions:
    - action: lock.unlock
      target:
        entity_id: lock.front_door
```

</details>

</details>

### 自动化：烟雾报警时解锁前门

如果您希望在紧急情况下减少一个步骤，Home Assistant 可以在检测到烟雾时解锁前门。此自动化会在烟雾传感器报告烟雾时立即解锁门。

- **触发器**：状态变化
  - **实体**：走廊烟雾传感器
  - **到**：检测到
- **动作**：解锁门锁
  - **目标**：前门门锁

<details>
<summary>烟雾报警期间解锁门的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Unlock the front door when smoke is detected"
  triggers:
    - trigger: state
      entity_id: binary_sensor.hall_smoke
      to: "on"
  actions:
    - action: lock.unlock
      target:
        entity_id: lock.front_door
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

- [锁定锁](/home-assistant/actions/lock.lock/index.md)：锁定一个或多个锁。

- [打开锁](/home-assistant/actions/lock.open/index.md)：打开一个或多个支持开门的锁的锁舌。

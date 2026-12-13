---
title: 发送遥控器命令
action: remote.send_command
domain: remote
description: 通过遥控器实体发送一条或多条命令。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - remote.learn_command
  - remote.delete_command
  - remote.turn_on
search: false
---

# 发送遥控器命令

**发送遥控器命令**（Send remote command）动作通过遥控器 实体 发送一条命令或一组命令。当自动化或脚本需要按下已保存的遥控器按钮（例如播放、暂停、音量增大或输入选择）时，可以使用它。

可用的设备 ID 和命令名称取决于遥控器集成以及它所知道的命令。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本发送遥控器命令：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建**以新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您想要控制的对象。在**按目标**下（参见[目标](#targets)），选择应发送命令的遥控器实体、设备、区域、楼层或标签。
6. 在该目标显示的动作中，选择**发送遥控器命令**。
7. 在**命令**中，输入要发送的命令。
8. _可选_：如果您的遥控器集成使用这些选项，请设置**设备**、**重复次数**、**延迟秒数**或**按住秒数**。
9. 选择**保存**。

### 用户界面中的选项

- **`Device`**（可选）：要向其发送命令的设备 ID。某些遥控器集成需要此值。
- **`Command`**（必需）：要发送的单条命令或命令列表。
- **`Repeats`**（可选）：重复命令的次数。默认为 1。
- **`Delay seconds`**（可选）：重复命令之间的等待时间。默认为 0.4 秒。
- **`Hold seconds`**（可选）：释放前按住命令的时间。默认为 0 秒。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `remote.send_command`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: remote.send_command
  target:
    entity_id: remote.living_room
  data:
    device: television
    command: play
```

</details>

这会通过 `remote.living_room` 向 `television` 设备发送 `play` 命令。

### YAML 中的选项

- **`device`**（`string`，可选）：要向其发送命令的设备 ID。某些遥控器集成需要此值。
- **`command`**（`string`，必需）：要发送的单条命令或命令列表。
- **`num_repeats`**（`integer`，可选，默认 `1`）：重复命令的次数。
- **`delay_secs`**（`float`，可选，默认 `0.4`）：重复命令之间的等待时间，单位为秒。
- **`hold_secs`**（`float`，可选，默认 `0`）：释放前按住命令的时间，单位为秒。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 remote 实体 运行动作。

- **实体**：一个特定的 remote 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 remote 实体。
- **区域**：某个房间或区域中的所有 remote 实体。
- **楼层**：某个楼层上的所有 remote 实体。
- **标签**：共享某个标签的所有 remote 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 remote 实体。

## 值得了解

- 此动作以遥控器实体为目标。
- 命令名称和设备 ID 取决于遥控器集成。如果命令未被接受，请查看您的遥控器集成的文档。
- 在发送命令之前，使用[学习遥控器命令](/home-assistant/actions/remote.learn_command/)让支持的遥控器学习该命令。
- 如果遥控器不可用，Home Assistant 将无法发送命令。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：前门打开时暂停电视

当前门打开时，向电视发送暂停命令。

- **触发器**：状态改变
  - **实体**：前门（`binary_sensor.front_door`）
  - **到**：On
- **动作**：发送遥控器命令
  - **目标**：客厅遥控器
  - **设备**：television
  - **命令**：pause

<details>
<summary>暂停电视的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Pause TV when the front door opens"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
  actions:
    - action: remote.send_command
      target:
        entity_id: remote.living_room
      data:
        device: television
        command: pause
```

</details>

</details>

### 自动化：夜间降低音量

在 22:00，发送三次音量减小命令。

- **触发器**：时间
  - **在**：22:00
- **动作**：发送遥控器命令
  - **目标**：客厅遥控器
  - **设备**：television
  - **命令**：volume_down
  - **重复次数**：3
  - **延迟秒数**：0.5

<details>
<summary>降低音量的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Lower TV volume at night"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: remote.send_command
      target:
        entity_id: remote.living_room
      data:
        device: television
        command: volume_down
        num_repeats: 3
        delay_secs: 0.5
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::










## 相关动作

探索相关动作：



- [学习遥控器命令](/home-assistant/actions/remote.learn_command/)：向受支持的遥控器实体教授一个或多个命令。




- [删除遥控器命令](/home-assistant/actions/remote.delete_command/)：从受支持的遥控器实体中删除一个或多个已学习的命令。




- [通过遥控器打开](/home-assistant/actions/remote.turn_on/)：通过遥控器实体发送打开命令。部分遥控器还可以启动特定的活动。

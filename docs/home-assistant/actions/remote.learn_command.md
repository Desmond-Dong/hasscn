---
title: 学习遥控器命令
action: remote.learn_command
domain: remote
description: 向受支持的遥控器实体教授一个或多个命令。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - remote.send_command
  - remote.delete_command
search: false
---

# 学习遥控器命令

**学习遥控器命令**（Learn remote command）动作会向受支持的遥控器实体教授一个命令或一组命令。当你的遥控器集成可以从另一个遥控器学习红外（IR）或射频（RF）命令时，可以使用它。

学习功能的支持情况取决于遥控器集成以及所选的遥控器实体。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中学习遥控器命令：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create**（创建）来新建一个。
3. 如果你正在设置新的自动化，请在 **When**（当）部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do**（然后执行）部分，选择 **Add action**（添加动作）。
5. 选择你想要控制的对象。在 **By target**（按目标）下（参见[目标](#targets)），选择应该学习该命令的遥控器实体、设备、区域、楼层或标签。
6. 在该目标显示的动作中，选择 **Learn remote command**（学习遥控器命令）。
7. _可选_：设置 **Device**（设备）、**Command**（命令）、**Command type**（命令类型）、**Alternative**（备选）或 **Timeout**（超时）。
8. 选择 **Save**（保存）。

### 用户界面中的选项

- **`Device`**（可选）：用于学习命令的设备 ID。
- **`Command`**（可选）：要学习的一个命令或一组命令。
- **`Command type`**（可选）：要学习的命令类型。选项为 **ir** 和 **rf**。默认为 **ir**。
- **`Alternative`**（可选）：将代码存储为备选。这对于离散代码很有用，例如仅打开设备的代码。
- **`Timeout`**（可选）：等待命令被学习的时间，以秒为单位。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `remote.learn_command`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: remote.learn_command
  target:
    entity_id: remote.living_room
  data:
    device: television
    command: mute
```

</details>

这会让 `remote.living_room` 学习 `television` 的 `mute` 命令。

### YAML 中的选项

- **`device`**（`string`，可选）：用于学习命令的设备 ID。
- **`command`**（`string`，可选）：要学习的一个命令或一组命令。
- **`command_type`**（`string`，可选，默认 `ir`）：要学习的命令类型。接受 `ir` 或 `rf`。
- **`alternative`**（`boolean`，可选，默认 `false`）：将代码存储为备选。这对于离散代码很有用，例如仅打开设备的代码。
- **`timeout`**（`integer`，可选）：等待命令被学习的时间，以秒为单位。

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

## 了解更多

- 此动作针对支持学习命令的遥控器实体。
- 学习通常需要你在 Home Assistant 等待信号时按下原始遥控器上的按钮。
- 具体的设备 ID、命令名称以及支持的命令类型取决于遥控器集成。
- 命令学习完成后，使用[发送遥控器命令](/home-assistant/actions/remote.send_command/)。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：从辅助按钮学习静音命令

当用户单独创建的辅助元素按钮被按下时，开始学习电视静音命令。

- **触发器**：状态改变
  - **实体**：Learn mute（`input_button.learn_mute`）
- **动作**：学习遥控器命令
  - **目标**：客厅遥控器
  - **设备**：television
  - **命令**：mute

<details>
<summary>学习静音命令的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Learn TV mute command"
  triggers:
    - trigger: state
      entity_id: input_button.learn_mute
  actions:
    - action: remote.learn_command
      target:
        entity_id: remote.living_room
      data:
        device: television
        command: mute
```

</details>

</details>

### 自动化：以更长的超时时间学习 RF 命令

当用户单独创建的辅助元素按钮被按下时，开始学习一个 RF 命令，并最多等待 30 秒。

- **触发器**：状态改变
  - **实体**：Learn gate command（`input_button.learn_gate_command`）
- **动作**：学习遥控器命令
  - **目标**：RF bridge 遥控器
  - **设备**：gate
  - **命令**：open
  - **命令类型**：rf
  - **超时**：30

<details>
<summary>学习 RF 命令的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Learn gate RF command"
  triggers:
    - trigger: state
      entity_id: input_button.learn_gate_command
  actions:
    - action: remote.learn_command
      target:
        entity_id: remote.rf_bridge
      data:
        device: gate
        command: open
        command_type: rf
        timeout: 30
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



- [发送遥控器命令](/home-assistant/actions/remote.send_command/)：通过遥控器实体发送一条或多条命令。




- [删除遥控器命令](/home-assistant/actions/remote.delete_command/)：从受支持的遥控器实体中删除一个或多个已学习的命令。

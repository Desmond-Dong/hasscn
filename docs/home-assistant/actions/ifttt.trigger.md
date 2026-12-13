---
title: 触发器
action: ifttt.trigger
domain: ifttt
description: 向 IFTTT 发送一个事件，以启动你的 IFTTT applet。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - ifttt.push_alarm_state
search: false
---

# 触发器

使用此动作向 [IFTTT](/home-assistant/integrations/ifttt/) 发送事件。在 IFTTT 中，带有 **Webhooks** 触发器的 applet 会监听该事件并运行其动作，例如发送通知或向电子表格添加一行。你可以随事件一起发送最多三个值，供 applet 使用。

仅当你将 IFTTT 密钥添加到 `configuration.yaml` 文件后，此动作才可用。请参阅[向 IFTTT 发送事件](/home-assistant/integrations/ifttt/#sending-events-to-ifttt)。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本向 IFTTT 发送事件：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **IFTTT: Trigger**。
6. 在 **Event** 中，输入你的 IFTTT applet 所监听的事件名称。
7. 可选：在 **Value 1**、**Value 2** 和 **Value 3** 中输入最多三个值。
8. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Event`**（必需）：要发送的事件名称。它必须与你的 IFTTT applet 中 Webhooks 触发器的事件名称匹配。
- **`Value 1`**（可选）：随事件一起发送的一个值。你的 applet 可以将其用作 `Value1`。
- **`Value 2`**（可选）：随事件一起发送的第二个值。你的 applet 可以将其用作 `Value2`。
- **`Value 3`**（可选）：随事件一起发送的第三个值。你的 applet 可以将其用作 `Value3`。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `ifttt.trigger`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: ifttt.trigger
  data:
    event: home_assistant_started
    value1: "Hello from Home Assistant"
```

</details>

这会向 IFTTT 发送 `home_assistant_started` 事件。

### YAML 中的选项

YAML 中有一个用户界面中不可用的额外选项：`target`，用于选择将事件发送到哪些 IFTTT 密钥。

- **`event`**（`string`，必需）：要发送的事件名称。它必须与你的 IFTTT applet 中 Webhooks 触发器的事件名称匹配。
- **`value1`**（`string`，可选）：随事件一起发送的一个值。
- **`value2`**（`string`，可选）：随事件一起发送的第二个值。
- **`value3`**（`string`，可选）：随事件一起发送的第三个值。
- **`target`**（`[string, list]`，可选）：要将事件发送到的 IFTTT 密钥名称，或密钥名称列表。仅在你设置了[多个 IFTTT 密钥](/home-assistant/integrations/ifttt/#multiple-ifttt-keys)时才有用。如果省略，事件将发送到你所有的密钥。

## 了解更多

- 如果 `target` 中的密钥名称在你的配置中不存在，Home Assistant 会记录一个错误并跳过该密钥。
- 如果无法连接到 IFTTT，该动作将失败并报错。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在 Home Assistant 启动时通知 IFTTT

每次 Home Assistant 启动时向 IFTTT 发送一个事件。在 IFTTT 中，带有针对 `home_assistant_started` 事件的 **Webhooks** 触发器的 applet 随后可以向你发送通知。

- **触发器**：Home Assistant
  - **Event**：Start
- **动作**：IFTTT: Trigger
  - **Event**：`home_assistant_started`
  - **Value 1**：`Home Assistant is up and running`

<details>
<summary>Home Assistant 启动时通知 IFTTT 的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Tell IFTTT when Home Assistant starts"
  triggers:
    - trigger: homeassistant
      event: start
  actions:
    - action: ifttt.trigger
      data:
        event: home_assistant_started
        value1: "Home Assistant is up and running"
```

</details>

</details>

### 自动化：在前门打开时通知 IFTTT

当前门打开时向 IFTTT 发送一个事件，例如使用 IFTTT applet 将其记录到电子表格中。

- **触发器**：State changed
  - **实体**：Front door (`binary_sensor.front_door`)
  - **To**：Open
- **动作**：IFTTT: Trigger
  - **Event**：`front_door_opened`
  - **Value 1**：`Front door`

<details>
<summary>前门打开时通知 IFTTT 的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Tell IFTTT when the front door opens"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
  actions:
    - action: ifttt.trigger
      data:
        event: front_door_opened
        value1: "Front door"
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



- [推送警报状态](/home-assistant/actions/ifttt.push_alarm_state/)：更新 IFTTT 警报控制面板的状态。

---
title: 设置灯光亮度跟踪状态
action: bond.set_light_brightness_tracked_state
domain: bond
description: 更新 Home Assistant 所认为的 Bond 灯光当前亮度。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - bond.set_light_power_tracked_state
  - bond.set_fan_speed_tracked_state
  - bond.set_switch_power_tracked_state
search: false
---

# 设置灯光亮度跟踪状态

使用此动作告诉 Home Assistant 一盏 Bond 灯光实际设置的亮度，而不会向灯光发送任何信号。Bond 通过单向无线电控制许多设备，因此它无法总是感知设备的真实状态。如果跟踪的亮度与灯光实际状态不同步，此动作可以纠正它。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置跟踪的灯光亮度：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Bond: Set light brightness tracked state**。
6. 在 **Entity** 中，选择您想要控制的灯光。
7. 将 **Brightness** 设置为灯光实际所处的值，范围为 0 到 255。
8. 选择 **Save**。

### 界面中的选项

- **`Brightness`**：灯光实际设置的亮度，从 0（关闭）到 255（全亮度）。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `bond.set_light_brightness_tracked_state`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: bond.set_light_brightness_tracked_state
  target:
    entity_id: light.living_room_lights
  data:
    brightness: 128
```

</details>

这告诉 Home Assistant `light.living_room_lights` 处于半亮度状态。

### YAML 中的选项

- **`brightness`**（`integer`，必需）：灯光实际设置的亮度，从 0（关闭）到 255（全亮度）。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 Bond light 运行动作。

- **实体**：一个特定的 Bond light，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 Bond light。
- **区域**：某个房间或区域中的所有 Bond light。
- **楼层**：某个楼层上的所有 Bond light。
- **标签**：共享某个标签的所有 Bond light。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 Bond light。

在界面中，此动作使用 **Entity** 字段而不是目标。在那里，您可以选择一盏灯光。要使用设备、区域、楼层或标签作为目标，请选择动作上的三点菜单 [mdi:dots-vertical]，然后选择 **Edit in YAML**。

## 了解更多

- 此动作仅更新跟踪状态。它不会向灯光发送信号，因此灯光保持原样。
- 亮度范围为 0 到 255，其中 255 为全亮度。若还要纠正灯光的开或关状态，请使用 [Set light power tracked state](/home-assistant/actions/bond.set_light_power_tracked_state/)。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：使用遥控器后重新同步灯光亮度

当物理遥控器告诉 Home Assistant 灯光被调暗时，使用此自动化，使跟踪的亮度与实际情况一致。

- **Trigger**: State changed
  - **Entity**: Light remote button sensor
  - **To**: Dim
- **Action**: Bond: Set light brightness tracked state
  - **Entity**: Living room lights
  - **Brightness**: `64`

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  - alias: "Resync the living room light brightness"
    triggers:
      - trigger: state
        entity_id: sensor.light_remote_button
        to: "dim"
    actions:
      - action: bond.set_light_brightness_tracked_state
        target:
          entity_id: light.living_room_lights
        data:
          brightness: 64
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



- [设置灯光电源跟踪状态](/home-assistant/actions/bond.set_light_power_tracked_state/)：更新 Home Assistant 认为 Bond 灯所处的电源状态。




- [设置风扇跟踪状态的速度](/home-assistant/actions/bond.set_fan_speed_tracked_state/)：更新 Home Assistant 所认为的 Bond 风扇当前运行速度。




- [设置开关电源跟踪状态](/home-assistant/actions/bond.set_switch_power_tracked_state/)：更新 Home Assistant 所认为的 Bond 开关电源状态。

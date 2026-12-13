---
title: 警告设备开始警报
action: zha.warning_device_warn
domain: zha
description: 在 Zigbee 警告设备上启动警笛和频闪警报。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - zha.warning_device_squawk
search: false
---

# 警告设备开始警报

使用此动作在 Zigbee 警告设备（例如警笛）上启动完整警报。设备会以声音向周围区域发出警报，并可选择在设定时长内闪烁频闪灯。您通过设备的 IEEE 地址来识别设备。一个常见用途是当您外出时，运动传感器检测到有人时鸣响警笛。

只有拥有管理员权限的用户才能运行此动作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中启动警报：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Zigbee Home Automation: Warning device starts alert**。
6. 设置设备，以及可选的模式、频闪、音量级别、时长和频闪细节。
7. 选择 **Save**。

### 界面中的选项

- **`IEEE`**：警告设备的 IEEE 地址。
- **`Mode`**（可选）：警告模式，用于设置警报声音的类型，取值 0 到 6。默认为 3。
- **`Strobe`**（可选）：设备在警报期间是否同时闪烁频闪灯。使用 1 表示闪烁，0 表示仅声音。默认为 1。
- **`Level`**（可选）：警笛的音量，取值 0（低）到 3（高）。默认为 2。
- **`Duration`**（可选）：警报持续的时长（以秒为单位）。默认为 5 秒。
- **`Duty cycle`**（可选）：每秒内频闪灯保持点亮的时间比例，取值 0 到 100，步长为 10。例如，40 表示点亮 0.4 秒、熄灭 0.6 秒。默认为 0。
- **`Intensity`**（可选）：频闪灯的亮度，取值 0（低）到 3（高）。默认为 2。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `zha.warning_device_warn`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: zha.warning_device_warn
  data:
    ieee: "00:0d:6f:00:05:7d:2d:34"
    duration: 10
```

</details>

这会让警笛鸣响 10 秒。

### YAML 中的选项

- **`ieee`**（`string`，必需）：警告设备的 IEEE 地址。
- **`mode`**（`integer`，可选）：警告模式，用于设置警报声音的类型，取值 0 到 6。默认为 3。
- **`strobe`**（`integer`，可选）：设备在警报期间是否同时闪烁频闪灯。使用 1 表示闪烁，0 表示仅声音。默认为 1。
- **`level`**（`integer`，可选）：警笛的音量，取值 0（低）到 3（高）。默认为 2。
- **`duration`**（`integer`，可选）：警报持续的时长（以秒为单位）。默认为 5 秒。
- **`duty_cycle`**（`integer`，可选）：每秒内频闪灯保持点亮的时间比例，取值 0 到 100，步长为 10。默认为 0。
- **`intensity`**（`integer`，可选）：频闪灯的亮度，取值 0（低）到 3（高）。默认为 2。

## 谨记

- 如果模式和频闪都设置为 0，则时长将被忽略，且不会发生任何事情。
- 每种模式的具体声音取决于设备。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：外出时检测到运动则鸣响警笛

当运动传感器开启且家中无人时，鸣响警笛 30 秒。

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  - alias: "Sound the siren on motion while away"
    triggers:
      - trigger: state
        entity_id: binary_sensor.hallway_motion
        to: "on"
    conditions:
      - condition: zone.occupancy_is_not_detected
        options:
          zone: zone.home
    actions:
      - action: zha.warning_device_warn
        data:
          ieee: "00:0d:6f:00:05:7d:2d:34"
          duration: 30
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



- [警报设备鸣叫](/home-assistant/actions/zha.warning_device_squawk/)：在 Zigbee 警报设备上发出一声短促的声音和闪光脉冲。

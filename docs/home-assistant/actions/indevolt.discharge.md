---
title: 放电
action: indevolt.discharge
domain: indevolt
description: 开始对 Indevolt 电池放电，直到达到目标荷电状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - indevolt.charge
search: false
---

# 放电

使用此动作可以让一台或多台 Indevolt 电池以设定的最大功率开始放电，直到达到目标荷电状态。如有需要，每台设备会切换到实时控制模式。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中开始放电：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Indevolt: Discharge**。
6. 在 **设备** 字段中选择 Indevolt 设备，然后设置 **目标 SOC** 和 **最大功率**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，您需要通过 **设备** 字段选择 Indevolt 设备，而不是选择区域、设备、实体或标签。

### UI 中的选项

- **`Device(s)`**（必需）：要开始放电的 Indevolt 设备。
- **`Target SOC`**（必需）：目标荷电状态，以百分比表示。达到该值时放电停止。
- **`Max. power`**（必需）：最大放电功率，单位为瓦特。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `indevolt.discharge`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: indevolt.discharge
  data:
    device_id: a1b2c3d4e5f6
    target_soc: 10
    power: 800
```

</details>

这会以最高 800 瓦特的功率对电池放电，直到达到 10%。

### YAML 中的选项

- **`device_id`**（`[string, list]`，必需）：要开始放电的 Indevolt 设备。
- **`target_soc`**（`integer`，必需）：目标荷电状态，以 0 到 100 的百分比表示。达到该值时放电停止。
- **`power`**（`integer`，必需）：最大放电功率，单位为瓦特，取值范围为 0 到 2400。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在晚高峰期间放电以避免从电网取电

当晚高峰电价时段开始且电池电量充足时，对电池放电以覆盖家庭用电，从而避免在电价高、碳排放高的高峰时段从电网取电。

- **触发器**：时间：17:00
- **条件**：数值状态
  - **实体**：Indevolt 电池 soc
  - **高于**：`30`
- **动作**：Indevolt: Discharge（以 800 瓦特放电至 20% SOC）

<details>
<summary>晚高峰期间电池放电的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Discharge battery during evening peak tariff"
  triggers:
    - trigger: time
      at: "17:00:00"
  conditions:
    - condition: numeric_state
      entity_id: sensor.indevolt_battery_soc
      above: 30
  actions:
    - action: indevolt.discharge
      data:
        device_id: your_device_id
        power: 800
        target_soc: 20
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



- [充电](/home-assistant/actions/indevolt.charge/)：开始为 Indevolt 电池充电，直到达到目标荷电状态。

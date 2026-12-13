---
title: 设置需求控制
action: daikin.set_demand_control
domain: daikin
since: 2026.11
description: 将设备的最大功率限制为其标称功率的百分比。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 设置需求控制

使用此动作将设备的最大功率限制为其标称功率的百分比，例如在电价高峰时段降低功耗。并非所有 Daikin 设备都支持需求控制。在不支持的设备上，该动作会返回错误。此动作仅适用于支持需求控制的设备。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置需求控制：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在 **按类型** 下，选择 **Daikin AC** 集成 下的 **设置需求控制** 动作。
6. 选择 **设备**，设置 **启用**，并根据需要配置 **最大功率** 和 **模式**。
7. 选择 **保存**。

### UI 中的选项

- **`Device`**（必需）：要限制的 Daikin 设备
- **`Enable`**（必需）：是否应启用需求控制。
- **`Maximum power`**（可选）：最大功率，以设备标称功率的百分比表示，范围为 40 到 100。默认为 100。仅在 **启用** 打开且 **模式** 为 **手动** 时使用。
- **`Mode`**（可选）：需求控制模式。选择 **手动** 或 **自动**。默认为 **手动**。在 **自动** 模式下，设备自行管理限制，**最大功率** 不会生效。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `daikin.set_demand_control`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: daikin.set_demand_control
  data:
    device_id: 17159993ce512ff1794b6c1abc6f3df3
    en_demand: true
    max_pow: 40
```

</details>

这会将 设备 `17159993ce512ff1794b6c1abc6f3df3` 的需求控制设置为标称功率的 40%。获取设备 ID 最简单的方法是先在 UI 中创建该动作，然后在动作上选择 **菜单** [mdi:dots-vertical] > **以 YAML 编辑**。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要限制的 Daikin 设备
- **`en_demand`**（`boolean`，必需）：是否应启用需求控制。
- **`max_pow`**（`integer`，可选，默认 `100`）：最大功率，以设备标称功率的百分比表示，范围为 40 到 100。仅在 `en_demand` 为 `true` 且 `mode` 为 `manual` 时使用。
- **`mode`**（`string`，可选，默认 `manual`）：需求控制模式。选择 `manual` 或 `auto`。在 `auto` 模式下，设备自行管理限制，`max_pow` 不会生效。

## 了解更多

- 此动作适用于 Daikin 气候设备。
- 如果多台室内机连接到一台室外机，室外机会自动选择限制最宽松的需求设置。例如，如果一台室内机设置为 80% 的容量限制，另一台设置为 50% 的容量限制，室外机将以最大 80% 的容量运行。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在高电价时段限制设备的最大功率

此示例假设 `binary_sensor.electricity_high_rate` 已存在，并在高电价时段开启。请将其替换为您的电价集成提供的实体，或您单独创建的实体。

- **触发器**：状态
  - **实体**：高电价信号（`binary_sensor.electricity_high_rate`）
  - **到**：开或关
- **动作**：如果-则
  - **如果**：高电价信号为开
  - **则**：设置需求控制
    - **设备**：Daikin 设备
    - **启用**：开
    - **最大功率**：40%
  - **否则**：设置需求控制
    - **设备**：Daikin 设备
    - **启用**：关

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  - alias: "Limit maximum AC power during high-rate periods"
    triggers:
      - trigger: state
        entity_id: binary_sensor.electricity_high_rate
        to:
          - "on"
          - "off"
    actions:
      - if:
          - condition: state
            entity_id: binary_sensor.electricity_high_rate
            state: "on"
        then:
          - action: daikin.set_demand_control
            data:
              device_id: "17159993ce512ff1794b6c1abc6f3df3"
              en_demand: true
              max_pow: 40
        else:
          - action: daikin.set_demand_control
            data:
              device_id: "17159993ce512ff1794b6c1abc6f3df3"
              en_demand: false
```

</details>

</details>

### 自动化：在夜间限制设备的最大功率

- **触发器**：状态
  - **实体**：太阳（`sun.sun`）
  - **到**：地平线以下或地平线以上
- **动作**：如果-则
  - **如果**：太阳位于地平线以下
  - **则**：设置需求控制
    - **设备**：Daikin 设备
    - **启用**：开
    - **最大功率**：60%
  - **否则**：设置需求控制
    - **设备**：Daikin 设备
    - **启用**：关

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  - alias: "Limit the maximum power of the unit during the night"
    triggers:
      - trigger: state
        entity_id: sun.sun
        to:
          - "below_horizon"
          - "above_horizon"
    actions:
      - if:
          - condition: state
            entity_id: sun.sun
            state: "below_horizon"
        then:
          - action: daikin.set_demand_control
            data:
              device_id: "17159993ce512ff1794b6c1abc6f3df3"
              en_demand: true
              max_pow: 60
        else:
          - action: daikin.set_demand_control
            data:
              device_id: "17159993ce512ff1794b6c1abc6f3df3"
              en_demand: false
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::

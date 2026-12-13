---
title: 设置被动模式功率
action: sofar.set_passive_mode_power
domain: sofar
description: 下发被动模式设定值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - sofar.set_passive_mode_timeout
  - sofar.set_feed_in_limit
  - sofar.set_active_power_limit
  - sofar.set_battery_cutoffs
search: false
---

# 设置被动模式功率

使用此动作可以直接控制 Sofar 逆变器在被动模式下的电池和电网功率：从电网取用（或向电网馈送）多少功率，以及逆变器为达到该目标可使用的电池功率窗口。这三个值均带符号，并作为一次写入发送到逆变器。仅适用于带电池储能的逆变器。

请同时设置[被动模式超时](/home-assistant/actions/sofar.set_passive_mode_timeout/)，这样如果在时限内没有新的命令下发，逆变器会回退到正常行为。

只有拥有管理员权限的用户才能运行此动作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中设置被动模式设定值：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Sofar: Set passive mode power**。
6. 选择 **Inverter**、**Grid power**，以及 **Minimum battery power** 和 **Maximum battery power**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体（entity）或标签。

### 用户界面中的选项

- **`Inverter`**（必需）：要接收此命令的 Sofar 逆变器。
- **`Grid power`**（必需）：从电网取用的功率，单位为瓦。负值则改为向电网馈送。
- **`Minimum battery power`**（必需）：电池功率窗口的下限，单位为瓦。
- **`Maximum battery power`**（必需）：电池功率窗口的上限，单位为瓦。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `sofar.set_passive_mode_power`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: sofar.set_passive_mode_power
  data:
    config_entry_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
    grid_power: 1000
    battery_power_min: -2000
    battery_power_max: 2000
```

</details>

这要求逆变器从电网取用 1000 W，同时允许电池在馈送 2000 W 和取用 2000 W 之间变化以达到该目标。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要接收此命令的 Sofar 逆变器。
- **`grid_power`**（`integer`，必需）：从电网取用的功率，单位为瓦。负值则改为向电网馈送。
- **`battery_power_min`**（`integer`，必需）：电池功率窗口的下限，单位为瓦。
- **`battery_power_max`**（`integer`，必需）：电池功率窗口的上限，单位为瓦。

## 须知

- 此动作仅适用于带电池储能的逆变器。如果您选择的配置条目不支持被动模式寄存器，该动作会报错失败，而不是静默地不做任何事。
- 请始终将此动作与[设置被动模式超时](/home-assistant/actions/sofar.set_passive_mode_timeout/)配合使用。如果没有设置超时，一个意外停止运行的脚本所下发的命令会一直保持生效。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：利用低价电网电力为电池充电

在已知的低价电价时段内，从电网取用固定功率为电池充电，然后在被动模式超时到期后让逆变器恢复其正常行为。

- **触发器**：时间，02:00
- **动作**：Sofar: Set passive mode power

<details>
<summary>低价时段充电的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Charge Sofar battery from cheap grid power"
  triggers:
    - trigger: time
      at: "02:00:00"
  actions:
    - action: sofar.set_passive_mode_timeout
      data:
        config_entry_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
        timeout: 3600
        action: return_to_previous_mode
    - action: sofar.set_passive_mode_power
      data:
        config_entry_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
        grid_power: 2000
        battery_power_min: 0
        battery_power_max: 2000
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



- [设置被动模式超时](/home-assistant/actions/sofar.set_passive_mode_timeout/)：设置被动模式命令的有效时长，以及超时后逆变器执行的操作。




- [设置馈网限制](/home-assistant/actions/sofar.set_feed_in_limit/)：限制逆变器向电网输出的功率。




- [设置有功功率限制](/home-assistant/actions/sofar.set_active_power_limit/)：以额定功率的百分比限制逆变器自身的输出。




- [设置电池截止值](/home-assistant/actions/sofar.set_battery_cutoffs/)：设置电池停止放电和充电的电量水平，与 SofarCloud 应用中相同。

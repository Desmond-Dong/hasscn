---
title: 设置有功功率限制
action: sofar.set_active_power_limit
domain: sofar
description: 以额定功率的百分比限制逆变器自身的输出。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - sofar.set_feed_in_limit
  - sofar.set_passive_mode_timeout
  - sofar.set_passive_mode_power
  - sofar.set_battery_cutoffs
search: false
---

# 设置有功功率限制

使用此动作可以将逆变器自身的发电量限制为其额定功率的百分比。与[设置馈电限制](/home-assistant/actions/sofar.set_feed_in_limit/)不同，后者仅对输送到电网的电量进行节流，而此动作直接限制发电量，不依赖于逆变器自身对电网流向的判断。

额定功率是逆变器铭牌上的数值，通常也包含在其型号名称中：4.4 KTLX-G3 的额定功率为 4.4 kW，因此 50% 的限制会将其限制在 2.2 kW。该集成目前不会从逆变器本身读取额定功率。

只有拥有管理员权限的用户才能运行此动作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中设置有功功率限制：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Sofar: Set active power limit**。
6. 选择**逆变器**、限制是否**已启用**，以及**限制**百分比。
7. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Inverter`**（必需）：要发送此指令的 Sofar 逆变器。
- **`Enabled`**（必需）：逆变器是否应用该限制。无论哪种情况都必须填写限制值，因为即使关闭此选项仍会写入限制值，但在重新启用之前逆变器会忽略它。
- **`Limit`**（必需）：输出上限，以额定功率的百分比表示。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `sofar.set_active_power_limit`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: sofar.set_active_power_limit
  data:
    config_entry_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
    enabled: true
    limit: 50
```

</details>

这会将逆变器自身的输出限制为其额定功率的 50%。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要发送此指令的 Sofar 逆变器。
- **`enabled`**（`boolean`，必需）：逆变器是否应用该限制。无论哪种情况都必须填写限制值， 因为即使关闭此选项仍会写入限制值，但在重新启用之前 逆变器会忽略它。
- **`limit`**（`float`，必需）：输出上限，以额定功率的百分比表示。

## 了解更多

- 如果您选择的配置条目不支持有功功率控制寄存器，此动作将报错失败，而不是静默地不执行任何操作。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当辅助元素被打开时削减发电量

一些电网运营商或电价方案要求在短时间内削减发电量。此自动化会对您切换（手动或通过其他自动化）的 `input_boolean` 辅助元素做出反应，将逆变器限制为额定功率的 20%，并在该辅助元素关闭时解除限制。

- **触发器**：状态改变
  - **实体**：Curtail solar helper
  - **到**：On
- **动作**：Sofar: Set active power limit

<details>
<summary>响应限电辅助元素的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Curtail Sofar generation"
  triggers:
    - trigger: state
      entity_id: input_boolean.curtail_solar
      to: "on"
  actions:
    - action: sofar.set_active_power_limit
      data:
        config_entry_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
        enabled: true
        limit: 20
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



- [设置馈网限制](/home-assistant/actions/sofar.set_feed_in_limit/)：限制逆变器向电网输出的功率。




- [设置被动模式超时](/home-assistant/actions/sofar.set_passive_mode_timeout/)：设置被动模式命令的有效时长，以及超时后逆变器执行的操作。




- [设置被动模式功率](/home-assistant/actions/sofar.set_passive_mode_power/)：下发被动模式设定值。




- [设置电池截止值](/home-assistant/actions/sofar.set_battery_cutoffs/)：设置电池停止放电和充电的电量水平，与 SofarCloud 应用中相同。

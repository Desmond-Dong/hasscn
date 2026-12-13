---
title: 设置 Breeze
action: renson.set_breeze
domain: renson
description: 配置 Renson 新风机的 Breeze 功能。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - renson.set_timer_level
  - renson.set_pollution_settings
search: false
---

# 设置 Breeze

**Renson: Set Breeze** 动作用于配置 Renson 新风机的 Breeze 功能。当室外温度超过设定值时，Breeze 会增强通风，从而帮助您的住宅自然降温。

您可以设置要使用的通风档位、激活 Breeze 的温度，以及是否开启该功能。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 fan 实体 运行动作。

- **实体**：一个特定的 fan 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 fan 实体。
- **区域**：某个房间或区域中的所有 fan 实体。
- **楼层**：某个楼层上的所有 fan 实体。
- **标签**：共享某个标签的所有 fan 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 fan 实体。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中配置 Breeze：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在创建新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **那么执行** 部分，选择 **添加动作**。
5. 选择您要控制的设备。在 **按目标** 下（参见[目标](#targets)），选择 Renson 新风机。
6. 在该目标显示的动作中，在 **Renson** 下选择 **Set Breeze**。
7. 选择 **Level** 和 **Temperature**，然后开启或关闭 **Activate**。
8. 选择 **保存**。

### 界面中的选项

- **`Level`**（必需）：Breeze 激活时使用的通风档位。可选：Level 1、Level 2、Level 3 或 Level 4。
- **`Temperature`**（必需）：激活 Breeze 的室外温度，单位为摄氏度，取值范围为 15 到 35。
- **`Activate`**（必需）：是否开启或关闭 Breeze 功能。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `renson.set_breeze`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: renson.set_breeze
  target:
    entity_id: fan.ventilation
  data:
    breeze_level: level3
    temperature: 22
    activate: true
```

</details>

当室外温度超过 22 °C 时，这会以 3 级开启 Breeze。

### YAML 中的选项

- **`breeze_level`**（`string`，必需）：Breeze 激活时使用的通风档位。可选 `level1`、 `level2`、`level3` 或 `level4`。
- **`temperature`**（`integer`，必需）：激活 Breeze 的室外温度，单位为摄氏度， 取值范围为 15 到 35。
- **`activate`**（`boolean`，必需，默认 `false`）：是否开启或关闭 Breeze 功能。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：夏季开启 Breeze

此自动化在夏季开始时启用 Breeze 功能，这样每当室外变暖时，新风机就会加强通风。

- **触发器**：状态改变
  - **实体**：Summer mode 辅助元素
  - **到**：On
- **动作**：Renson: Set Breeze
  - **目标**：新风机
  - **Level**：`level3`
  - **Temperature**：`24`
  - **Activate**：开启

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Enable Breeze in summer"
  triggers:
    - trigger: state
      entity_id: input_boolean.summer_mode
      to: "on"
  actions:
    - action: renson.set_breeze
      target:
        entity_id: fan.ventilation
      data:
        breeze_level: level3
        temperature: 24
        activate: true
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



- [设置定时器](/home-assistant/actions/renson.set_timer_level/)：让 Renson 新风设备在选定档位上运行一段设定的时间。




- [设置污染设置](/home-assistant/actions/renson.set_pollution_settings/)：配置 Renson 新风设备的污染设置。

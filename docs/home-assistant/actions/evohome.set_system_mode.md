---
title: 设置系统模式
action: evohome.set_system_mode
domain: evohome
description: 设置 Evohome 系统模式，可以无限期生效，也可以设定一段时间，到期后自动恢复为 Auto。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - evohome.set_zone_override
  - evohome.set_dhw_override
search: false
---

# 设置系统模式

使用此动作可将您的 Evohome 系统切换到其他模式，例如外出度假时使用 **Away**，或使用 **AutoWithEco** 让温度稍微降低运行。您可以将模式设置为无限期生效，也可以设定一段时间，到期后系统会自动恢复为 **Auto**。

这是 Evohome 原生的设置限时模式的方式，例如外出三天而不是无限期外出。并非每个系统都支持所有模式。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置系统模式：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在创建新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您的 Evohome 控制器的 climate 实体。
6. 在该目标显示的动作中，选择 **设置系统模式**。
7. 选择您想要的 **模式**，并可选择设置 **周期** 或 **时长**。
8. 选择 **保存**。

### UI 中的选项

- **`Mode`**：要设置的系统模式，例如 Auto、AutoWithEco、Away、Custom、DayOff 或 HeatingOff。
- **`Period`**（可选）：以天为单位的时间周期，仅用于 Away、DayOff 或 Custom 模式。系统会在午夜恢复为 Auto，今天算作第一天，最多 99 天。
- **`Duration`**（可选）：以小时为单位的时长，仅用于 AutoWithEco 模式，最多 24 小时。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `evohome.set_system_mode`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: evohome.set_system_mode
  target:
    entity_id: climate.my_home
  data:
    mode: AutoWithEco
    duration:
      hours: 1
      minutes: 30
```

</details>

这会让系统以 **AutoWithEco** 模式运行一个半小时，然后恢复为 **Auto**。

要外出若干天，请使用 `period` 而不是 `duration`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: evohome.set_system_mode
  target:
    entity_id: climate.my_home
  data:
    mode: Away
    period:
      days: 30
```

</details>

### YAML 中的选项

- **`mode`**（`string`，必需）：要设置的系统模式。可以是 `Auto`、`AutoWithEco`、`Away`、 `Custom`、`DayOff` 或 `HeatingOff` 之一。
- **`period`**（`map`，可选）：以天为单位的时间周期，仅用于 `Away`、`DayOff` 或 `Custom` 模式。系统会在午夜恢复为 `Auto`，今天算作 第一天，最多 99 天。
- **`duration`**（`map`，可选）：以小时为单位的时长，仅用于 `AutoWithEco` 模式，最多 24 小时。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 climate 实体 运行动作。

- **实体**：一个特定的 climate 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 climate 实体。
- **区域**：某个房间或区域中的所有 climate 实体。
- **楼层**：某个楼层上的所有 climate 实体。
- **标签**：共享某个标签的所有 climate 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 climate 实体。

## 了解更多

- `period` 和 `duration` 选项不能同时使用。`duration` 用于 **AutoWithEco**，`period` 用于 **Away**、**DayOff** 或 **Custom**。**Auto** 和 **HeatingOff** 模式不接受时间。
- 目标应为控制器的 climate 实体。只有控制器才有系统模式，因此以供暖区域为目标会返回错误。
- 对于日常更改，通用的 [climate 动作](/home-assistant/integrations/climate/) 也可以使用。Evohome 原生动作提供了对限时模式的访问，在与 Amazon Alexa 或 Google Home 等第三方系统集成时非常有用。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：所有人离开时切换到 Away 模式

当最后一个人离开家时，将供暖系统切换到 **Away** 模式，使其以较低的设定点运行，直到有人回家。

- **触发器**：状态改变
  - **实体**：Home 地理位置区域
  - **到**：0
- **动作**：Honeywell Total Connect Comfort (Europe)：设置系统模式，模式为 Away
  - **目标**：My home (`climate.my_home`)

<details>
<summary>切换到 Away 模式的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Set Evohome to Away when everyone leaves"
  triggers:
    - trigger: state
      entity_id: zone.home
      to: "0"
  actions:
    - action: evohome.set_system_mode
      target:
        entity_id: climate.my_home
      data:
        mode: Away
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



- [设置区域覆盖](/home-assistant/actions/evohome.set_zone_override/)：覆盖供暖区域的设定温度，可以无限期持续，也可以持续一段设定的时间。




- [设置生活热水覆盖](/home-assistant/actions/evohome.set_dhw_override/)：覆盖生活热水的状态，可以无限期覆盖，也可以在设定的时间内覆盖。

---
title: 灯已关闭
condition: light.is_off
domain: light
description: 测试一个或多个灯是否处于关闭状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - light.is_on
  - light.is_brightness
search: false
---

# 灯已关闭

当灯的实体当前处于关闭状态时，**灯已关闭**条件通过。使用它可以限制自动化，使其仅在特定灯（或所有目标灯）已经熄灭时才运行。

当目标为多个灯时，该条件的**行为**选项控制检查结果的组合方式。你可以要求任意一个目标灯处于关闭状态，也可以要求所有灯都处于关闭状态。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**灯已关闭**。
5. 在**目标**下，选择灯实体、区域、楼层或标签。
6. 在**条件通过条件**下，选择**任意**或**全部**。
7. 选择**保存**。

### 界面中的选项

- **`Condition passes if`**：当目标为多个灯时，控制结果的组合方式。选择**任意**表示只要至少一个目标灯处于关闭状态即通过，选择**全部**表示只有所有目标灯都处于关闭状态才通过。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `light.is_off`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: light.is_off
  target:
    entity_id: light.bedroom
```

</details>

当卧室灯当前处于关闭状态时，此条件通过。

### YAML 中的选项

- **`behavior`**（`string`，可选，默认 `any`）：当目标为多个灯时，控制结果的组合方式。接受 `all` 或 `any`。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 light 实体。

- **实体**：一个特定的 light 实体，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 light 实体。
- **区域**：某个房间或区域中的每个 light 实体。
- **楼层**：某个楼层上的每个 light 实体。
- **标签**：共享某个标签的每个 light 实体。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 light 实体。

## 了解更多

- 处于 `unavailable` 或 `unknown` 状态的 Lights 会被跳过。使用 **Any** 时，只要其他目标 lights 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 lights 都匹配，条件才通过。如果所有目标 lights 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

- 若要改为在灯处于开启状态时限制自动化，请使用[灯已开启](/home-assistant/conditions/light.is_on/)。
- 与[灯已关闭](/home-assistant/triggers/light.turned_off/)触发器配合使用，仅在灯切换到关闭状态时作出反应。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：仅当卧室仍然黑暗时才运行晨间唤醒

在工作日的 07:00 启动晨间唤醒流程，但仅当卧室灯仍然关闭时才执行。如果你已经醒来，则跳过该流程。

- **触发器**：时间：07:00
- **条件**：时间
  - **星期几**：星期一、星期二、星期三、星期四、星期五
- **条件**：灯已关闭
- **目标**：卧室灯
- **条件通过条件**：全部
- **动作**：脚本：晨间唤醒

<details>
<summary>带条件限制的早晨唤醒的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Morning wake-up only if bedroom dark"
  triggers:
    - trigger: time
      at: "07:00:00"
  conditions:
    - condition: time
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
    - condition: light.is_off
      target:
        entity_id: light.bedroom
      options:
        behavior: all
  actions:
    - action: script.morning_wake_up
```

</details>

</details>

## 仍然遇到问题？

要找出条件未通过的原因，可以在自动化编辑器中实时检查该条件，并查看本次运行的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些方法都没有帮助，Home Assistant 社区可以快速为你提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖并附上你正在使用的条件以及你期望的结果，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
当你用通俗的语言描述自己的需求时，像 ChatGPT 或 Claude 这样的 AI 助手也能解释条件，或为你推荐合适的条件。
:::







## 相关条件

探索相关条件：



- [灯已打开](/home-assistant/conditions/light.is_on/)：测试一个或多个灯当前是否已打开。




- [灯光亮度](/home-assistant/conditions/light.is_brightness/)：测试一个或多个灯的亮度。

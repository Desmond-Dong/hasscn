---
title: 夜晚
condition: sun.is_night
domain: sun
description: 测试当前是否为夜晚。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - sun.is_set
  - sun.is_evening_twilight
  - sun.is_morning_twilight
search: false
---

# 夜晚

**夜晚**（It is night）条件在真正的黑暗时段通过：当太阳位于地平线以下 18° 或更深时，即天文暮色也已结束、天空完全变暗的时刻。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)来计算这一点。

当您希望自动化（automation）仅在深夜运行，而不仅仅是在日落后运行时，可以使用此条件。例如，将状态灯调至最低亮度，或者运行一个只有天空完全变暗时才有意义的观星场景（scene）。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中搜索并选择 **夜晚**。
5. 选择 **保存**。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `sun.is_night`。它没有任何选项：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: sun.is_night
```

</details>

只有当天空完全变暗时才会通过。

## 了解更多

- 此条件不使用目标（target）。它会检查您配置的家庭位置处的太阳状态。
- 这里的夜晚指太阳位于 -18° 或更低的高度角（天文暮色结束）。这比[太阳已落山](/home-assistant/conditions/sun.is_set/)更严格，后者在暮色期间也会通过。
- 在夏季的高纬度地区，太阳可能永远不会降到 -18° 以下。在这些日子里，此条件永远不会通过。当太阳完全不落山时，[太阳已落山](/home-assistant/conditions/sun.is_set/)也会出现同样的情况。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：深夜调暗走廊夜灯

当在完全黑暗时段检测到走廊有移动时，以低亮度而非全功率打开灯光。

- **触发器**：状态已更改
  - **实体**：走廊移动传感器
  - **到**：已检测到
- **条件**：夜晚
- **动作**：打开灯光
  - **目标**：走廊灯
  - **亮度**：`10`%

<details>
<summary>调暗夜灯的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Dim hallway light at night"
  triggers:
    - trigger: state
      entity_id: binary_sensor.hallway_motion
      to: "on"
  conditions:
    - condition: sun.is_night
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hallway
      data:
        brightness_pct: 10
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



- [太阳已落山](/home-assistant/conditions/sun.is_set/)：测试太阳是否已落山。




- [处于傍晚暮色](/home-assistant/conditions/sun.is_evening_twilight/)：测试当前是否处于傍晚暮色，可选指定暮色类型。




- [处于晨曦时段](/home-assistant/conditions/sun.is_morning_twilight/)：测试当前是否处于晨曦时段，可选指定具体类型。

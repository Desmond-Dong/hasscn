---
title: 太阳已落山
condition: sun.is_set
domain: sun
description: 测试太阳是否已落山。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - sun.is_up
  - sun.is_evening_twilight
  - sun.is_night
search: false
---

# 太阳已落山

当太阳在你所在位置的地平线以下时，**太阳已落山**条件通过。Home Assistant 会根据你的[家庭位置](/home-assistant/docs/configuration/basic/)进行计算，因此随着季节变化导致日出日落时间改变时，它依然保持准确。

可以用它来限制自动化，使其只在天黑后运行，例如在夜间检测到移动时打开灯光，或在太阳落山后关闭百叶窗。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 在搜索框中搜索并选择 **Sun is set**。
5. 选择 **Save**。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `sun.is_set`。它没有任何选项：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: sun.is_set
```

</details>

只要太阳位于地平线以下，此条件即通过。

## Good to know

- 此条件不使用目标。它检查的是你配置的家庭位置处的太阳状态。
- "落山"使用与日出日落相同的地平线定义，因此条件恰好在那些时刻翻转。如需相反的检查，请使用 [Sun is up](/home-assistant/conditions/sun.is_up/)。
- 从日落到日出的整个期间，包括暮光和深夜，太阳都处于落山状态。如果你特别需要完全黑暗，请使用 [It is night](/home-assistant/conditions/sun.is_night/)。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：太阳落山后关闭百叶窗

当太阳落山后在客厅检测到移动时，关闭百叶窗过夜。

- **触发器**：状态改变
  - **实体**：客厅移动传感器
  - **到**：Detected
- **条件**：太阳已落山
- **动作**：关闭遮罩
  - **目标**：客厅百叶窗

<details>
<summary>日落后关闭窗帘的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Close blinds after sunset"
  triggers:
    - trigger: state
      entity_id: binary_sensor.living_room_motion
      to: "on"
  conditions:
    - condition: sun.is_set
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.living_room_blinds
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



- [太阳已升起](/home-assistant/conditions/sun.is_up/)：测试太阳是否已升起。




- [处于傍晚暮色](/home-assistant/conditions/sun.is_evening_twilight/)：测试当前是否处于傍晚暮色，可选指定暮色类型。




- [夜晚](/home-assistant/conditions/sun.is_night/)：测试当前是否为夜晚。

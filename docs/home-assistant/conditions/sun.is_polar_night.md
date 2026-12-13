---
title: 极夜
condition: sun.is_polar_night
domain: sun
description: 测试当前是否为极夜。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - sun.is_midnight_sun
  - sun.is_night
  - sun.is_set
search: false
---

# 极夜

**极夜**条件在极夜期间通过。极夜是高纬度地区一年中太阳连续 24 小时保持在地平线以下、从不升起的时段。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)来计算这一情况。

您可以用它来调整那些通常依赖日出的自动化。例如，在黑暗的季节运行一盏日光灯，或者在太阳从不升起的白天保持室内灯光开启。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**极夜**。
5. 选择**保存**。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `sun.is_polar_night`。它没有任何选项：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: sun.is_polar_night
```

</details>

仅当太阳全天候保持在地平线以下时，此条件才会通过。

## 了解更多

- 此条件不使用目标。它会检查您所配置家庭位置的太阳状态。
- 极夜只发生在高纬度地区（大致在极圈以上）的当地冬季。远离极地的地区，此条件永远不会通过。
- 此条件以太阳正午的每日最高点为准：当正午最高点仍低于地平线时条件通过，并在最高点再次升出地平线的那个太阳正午关闭。在完整的极夜日，太阳不会越过地平线，因此[日出](/home-assistant/triggers/sun.sunrise/)和[日落](/home-assistant/triggers/sun.sunset/)不会触发，[太阳已升起](/home-assistant/conditions/sun.is_up/)也不会通过。
- 在极夜结束的那一天，太阳可能会在正午前后短暂越过地平线，而条件要到太阳正午才关闭。即使在极夜期间，当太阳恰好位于地平线附近时，正午前后仍可能有晨昏蒙影。
- 对于一年中相反的时段，即太阳全天保持在地平线以上时，请使用[极昼](/home-assistant/conditions/sun.is_midnight_sun/)。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在极夜期间运行日光灯

在极夜期间早晨到来时，打开一盏明亮的日光灯，即使太阳不升起，房间也能有一些光亮。

- **触发器**：时间
  - **在时间**：`8:00:00` AM
- **条件**：极夜
- **动作**：打开灯
  - **目标**：日光灯

<details>
<summary>极夜期间日光灯的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Daylight lamp during the polar night"
  triggers:
    - trigger: time
      at: "08:00:00"
  conditions:
    - condition: sun.is_polar_night
  actions:
    - action: light.turn_on
      target:
        entity_id: light.daylight_lamp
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



- [现在是极昼](/home-assistant/conditions/sun.is_midnight_sun/)：测试当前是否为极昼。




- [夜晚](/home-assistant/conditions/sun.is_night/)：测试当前是否为夜晚。




- [太阳已落山](/home-assistant/conditions/sun.is_set/)：测试太阳是否已落山。

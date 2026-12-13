---
title: 现在是极昼
condition: sun.is_midnight_sun
domain: sun
description: 测试当前是否为极昼。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - sun.is_polar_night
  - sun.is_up
  - sun.is_night
search: false
---

# 现在是极昼

**现在是极昼**（It is midnight sun）条件在极昼期间通过。极昼是高纬度地区一年中的一段时间，此时太阳在整整 24 小时内都保持在地平线以上，从不落下。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)来计算这一情况。

您可以用它来调整那些通常依赖日落的自动化。例如，在明亮的季节里让遮光窗帘在夜间保持关闭，或者跳过那些只有在天黑后才有意义的自动化。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**现在是极昼**。
5. 选择**保存**。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `sun.is_midnight_sun`。它没有任何选项：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: sun.is_midnight_sun
```

</details>

只有当太阳全天候保持在地平线以上时，此条件才会通过。

## 了解更多

- 此条件不使用目标。它会检查您配置的家庭位置的太阳状态。
- 极昼只发生在高纬度地区（大致在极圈以上）的当地夏季。在远离极地的地区，此条件永远不会通过。
- 此条件跟随太阳的每日最低点，即太阳午夜：当该午夜最低点保持在地平线以上时条件通过，并在太阳午夜时该最低点再次降到地平线以下时关闭。在完整的极昼日，太阳不会越过地平线，因此[日出](/home-assistant/triggers/sun.sunrise/)和[日落](/home-assistant/triggers/sun.sunset/)不会触发，[现在是夜晚](/home-assistant/conditions/sun.is_night/)也不会通过。
- 在极昼结束的那一天，太阳可能会在午夜前后短暂地降到地平线以下，然后条件才会在太阳午夜时关闭。
- 对于一年中相反的时段，即太阳整天都低于地平线时，请使用[现在是极夜](/home-assistant/conditions/sun.is_polar_night/)。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在极昼期间保持卧室黑暗

在极昼期间的就寝时间，关闭卧室遮光窗帘，使房间即使太阳仍然升起也能保持黑暗。

- **触发器**：时间
  - **在时间**：`22:00`
- **条件**：现在是极昼
- **动作**：关闭卷帘
  - **目标**：卧室遮光窗帘

<details>
<summary>极昼期间关闭窗帘的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Close blackout blinds during the midnight sun"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: sun.is_midnight_sun
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.bedroom_blackout_blinds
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



- [极夜](/home-assistant/conditions/sun.is_polar_night/)：测试当前是否为极夜。




- [太阳已升起](/home-assistant/conditions/sun.is_up/)：测试太阳是否已升起。




- [夜晚](/home-assistant/conditions/sun.is_night/)：测试当前是否为夜晚。

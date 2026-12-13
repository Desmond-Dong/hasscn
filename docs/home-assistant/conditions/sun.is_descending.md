---
title: 太阳正在下沉
condition: sun.is_descending
domain: sun
description: 测试太阳是否正在下沉。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - sun.is_ascending
  - sun.is_set
  - sun.is_evening_twilight
search: false
---

# 太阳正在下沉

**太阳正在下沉**条件在太阳下沉期间通过。这发生在太阳正午到太阳午夜之间的半天，此时太阳的高度角正在降低。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)来计算这一点。

使用它可以在不指定具体时间的情况下区分下午、傍晚与上午。例如，只在太阳下沉时运行某个例程，而与季节无关。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**And if**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**太阳正在下沉**。
5. 选择**保存**。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `sun.is_descending`。它没有选项：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: sun.is_descending
```

</details>

在太阳向太阳午夜下沉期间，此条件通过。

## 了解更多

- 此条件不使用目标。它检查您配置的家庭位置的太阳状态。
- 下沉涵盖一天中整个下沉的半段，从太阳正午到太阳午夜，包括日落后的时间。它不限于白天。如果您只想要下沉的白天时段，请与[太阳已升起](/home-assistant/conditions/sun.is_up/)结合使用。
- 对于一天中相反的半段，请使用[太阳正在升起](/home-assistant/conditions/sun.is_ascending/)。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：仅在下午放下遮阳篷

当露台变热时放下遮阳篷，但仅在太阳下沉时执行，这样它响应的是下午的阳光而不是温暖的上午。

- **触发器**：数值状态越过阈值
  - **实体**：露台温度
  - **高于**：`28`
- **条件**：太阳正在下沉
- **动作**：关闭遮罩
  - **目标**：露台遮阳篷

<details>
<summary>仅下午使用的遮阳篷的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Lower awning on a hot afternoon"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.patio_temperature
      above: 28
  conditions:
    - condition: sun.is_descending
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.patio_awning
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



- [太阳正在上升](/home-assistant/conditions/sun.is_ascending/)：测试太阳是否正在上升。




- [太阳已落山](/home-assistant/conditions/sun.is_set/)：测试太阳是否已落山。




- [处于傍晚暮色](/home-assistant/conditions/sun.is_evening_twilight/)：测试当前是否处于傍晚暮色，可选指定暮色类型。

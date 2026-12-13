---
title: 模板
trigger: template
domain: homeassistant
description: 当模板从 false 变为 true 时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - state
  - numeric_state
  - time_pattern
search: false
---

# 模板

当没有单一实体能告诉你想要响应的情况时，**模板**触发器就非常有用。你可以编写一个 模板，将多个实体组合起来或计算出一个值，当该模板从 false 变为 true 时，触发器就会响应。例如，它可以在你的太阳能电池板发电量超过家庭用电量时响应，或者在洗衣机的耗电量降至接近零时响应。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当…时**部分，选择**添加触发器**。
4. 搜索并选择**模板**触发器。
5. 在**值模板**中，输入一个在触发器应当响应时渲染为 `true` 的模板。
   - 例如：`{{ is_state('device_tracker.paulus', 'home') }}`
6. 可选：在**至少持续**中，输入模板必须保持为 true 多长时间后触发器才响应。除了**时长**，你还可以输入一个**模板**。
7. 选择**保存**。

### 用户界面中的选项

- **`Value template`**（必需）：要检查的模板。当模板从 false 变为 true 时，触发器响应。
- **`For at least`**（可选）：模板必须保持为 true 多长时间后触发器才响应。默认为 `0` 小时、`00` 分钟、`00` 秒（立即响应）。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，使用 `trigger: template`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: template
  value_template: "{{ is_state('device_tracker.paulus', 'home') }}"
  for: "00:01:00"
```

</details>

当 Paulus 在家满 1 分钟时，此触发器运行。

### YAML 中的选项

- **`trigger`**（`string`，必需）：触发器类型。对于此触发器，使用 `template`。
- **`value_template`**（`template`，必需）：要检查的模板。当模板从 false 变为 true 时，触发器响应。
- **`for`**（`[string, integer, map, template]`，可选，默认 `00:00:00`）：模板必须保持为 true 多长时间后触发器才响应。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。你也可以使用一个模板，Home Assistant 会在 `value_template` 变为 true 时渲染它。有关所有可接受格式和模板的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

此示例为 `for` 使用了一个模板。当 Paulus 在家的分钟数等于 `input_number.minutes` 所设置的值时，触发器响应：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: template
  value_template: "{{ is_state('device_tracker.paulus', 'home') }}"
  for:
    minutes: "{{ states('input_number.minutes') | int(0) }}"
```

</details>

## 需要了解的事项

- 触发器仅在模板从 false 变为 true 时响应。如果 Home Assistant 设置触发器时模板已经为 true，则触发器只有在模板先变为 false 之后才会响应。
- 以下结果被视为 true：`true`、不为 `0` 的数字，以及字符串 `yes`、`on` 和 `enable`。任何其他结果都被视为 false。
- 当模板中的某个实体发生变化时，Home Assistant 会重新渲染该模板。你也可以检查某个属性，例如使用 `{{ is_state_attr('climate.living_room', 'preset_mode', 'away') }}`。
- 使用当前时间的模板，例如使用了 `now()`、`utcnow()`、`today_at`、`relative_time`、`time_since` 或 `time_until` 的模板，会在每分钟开始时重新渲染。详情请参阅[获取当前时间](/home-assistant/docs/templating/dates-and-times/#getting-the-current-time)。不包含实体且未使用上述任何内容的模板只会在 Home Assistant 设置触发器时渲染一次。
- 如果你使用了**至少持续**（`for`），模板必须在整段时间内保持为 true。如果时间未到模板就变为 false，触发器不会响应。请使用渲染为 `true` 或 `false` 的模板：如果结果在保持为 true 期间发生变化，例如从 `5` 变为 `6`，计时器会停止，触发器只有在模板先变为 false 之后才会响应。
- 如果你使用了**至少持续**（`for`），当 Home Assistant 重启或自动化重新加载时，计时器会重置。如果这对你的自动化造成问题，你可以让自动化改为设置一个[日期和时间辅助元素](/home-assistant/integrations/input_datetime/)，然后在[时间触发器](/home-assistant/triggers/time/)中使用该辅助元素。
- 如果模板无法渲染，例如由于模板中存在错误，触发器不会响应，并且 Home Assistant 会记录一条警告。
- 有关此触发器传递给你的条件和动作的数据，例如 `trigger.entity_id`，请参阅[模板触发器](/home-assistant/docs/automation/trigger-data/#template-triggers)。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

对于此触发器，请更改模板所使用的某个实体，使模板变为 true。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：利用太阳能盈余运行洗碗机

当太阳能电池板的发电量超过家庭用电量 1.5 kW 并持续 10 分钟时，打开洗碗机。在此示例中，两个传感器都以 kW 为单位报告功率。只有当两个传感器都有值时，模板才会变为 true，因此当其中一个传感器不可用时，洗碗机不会启动。

- **触发器**：模板
  - **值模板**：下方 YAML 示例中的模板
  - **至少持续**：10 分钟
- **动作**：打开开关
  - **目标**：洗碗机（`switch.dishwasher`）

<details>
<summary>利用太阳能盈余运行洗碗机的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Dishwasher on surplus solar"
  triggers:
    - trigger: template
      value_template: >
        {{
          has_value('sensor.solar_power')
          and has_value('sensor.home_power_use')
          and states('sensor.solar_power') | float
            - states('sensor.home_power_use') | float > 1.5
        }}
      for:
        minutes: 10
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.dishwasher
```

</details>

</details>

### 自动化：洗衣机洗完时发送通知

当洗衣机的耗电量保持在 5 W 以下但不为 0 W，并持续 3 分钟时，向你的手机发送通知。等待 3 分钟可以避免在洗涤周期中短暂的低功率时刻（例如机器启动或暂停浸泡时）发送通知。

- **触发器**：模板
  - **值模板**：下方 YAML 示例中的模板
  - **至少持续**：3 分钟
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）
  - **消息**：洗衣机已洗完。

<details>
<summary>洗衣机洗完时发送通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Washing machine done"
  triggers:
    - trigger: template
      value_template: >
        {{
          states('sensor.washing_machine_power') | float(0) < 5
          and states('sensor.washing_machine_power') | float(0) > 0
        }}
      for:
        minutes: 3
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The washing machine is done."
```

</details>

</details>

## 仍然没有解决？

要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 **未触发** 的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖，说明你正在使用的触发器以及期望发生的情况，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。
:::










## 相关触发器

探索相关触发器：



- [状态已更改](/home-assistant/triggers/state/)：当状态或某个属性发生更改时触发。




- [数值状态越过阈值](/home-assistant/triggers/numeric_state/)：当数值越过阈值时触发。




- [时间模式](/home-assistant/triggers/time_pattern/)：按定义的时间间隔周期性触发。

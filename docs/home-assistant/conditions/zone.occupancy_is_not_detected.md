---
title: 地理区域（zone）未检测到有人占用
condition: zone.occupancy_is_not_detected
domain: zone
description: 测试一个或多个地理区域是否无人。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - zone.occupancy_is_detected
  - zone.not_in_zone
search: false
---

# 地理区域（zone）未检测到有人占用

当所选地理区域为空时，**地理区域（zone）未检测到有人占用**条件通过。使用它可以让自动化仅在没有人在某个地理区域内时继续执行。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中搜索并选择 **地理区域（zone）未检测到有人占用**。
5. 在 **地理区域** 下，选择要检查的地理区域。
6. 在 **至少持续** 下，你可以设置该地理区域必须已空置多长时间条件才通过。保持为零则条件立即通过。
7. 选择 **保存**。

### 用户界面中的选项

- **`Zone`**（必需）：要监控的地理区域。
- **`For at least`**（可选）：该地理区域必须已空置多长时间条件才通过。默认为零，即立即通过。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `zone.occupancy_is_not_detected`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: zone.occupancy_is_not_detected
  options:
    zone: zone.home
```

</details>

当 `zone.home` 为空时通过。

### YAML 中的选项

- **`zone`**（`string`，必需）：要监控的地理区域。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：该地理区域必须已空置多长时间条件才通过。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

## 了解更多

- 当地理区域的状态为 `0` 时，该区域为空。
- 如果地理区域状态为 `unknown` 或 `unavailable`，条件不通过。
- 要检查相反的状态，请使用[地理区域（zone）检测到有人占用](/home-assistant/conditions/zone.occupancy_is_detected/)。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：仅当家中无人时运行扫地机器人

在 10:00，如果家庭地理区域为空，此自动化启动机器人吸尘器。

- **触发器**：时间
  - **时间**：`10:00`
- **条件**：地理区域（zone）未检测到有人占用
  - **地理区域**：Home（`zone.home`）
- **动作**：启动吸尘器
  - **目标**：楼下吸尘器（`vacuum.downstairs`）

<details>
<summary>仅当家中无人时运行吸尘器的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Run the vacuum when home is empty"
  triggers:
    - trigger: time
      at: "10:00:00"
  conditions:
    - condition: zone.occupancy_is_not_detected
      options:
        zone: zone.home
  actions:
    - action: vacuum.start
      target:
        entity_id: vacuum.downstairs
```

</details>

</details>

### 自动化：日出后如果家中无人则关闭门廊灯

在日出时，如果家庭地理区域为空，此自动化关闭门廊灯。

- **触发器**：日出
- **条件**：地理区域（zone）未检测到有人占用
  - **地理区域**：Home（`zone.home`）
- **动作**：关闭灯
  - **目标**：门廊灯（`light.porch`）

<details>
<summary>日出后如果家中无人则关闭门廊灯的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn off the porch light after sunrise if home is empty"
  triggers:
    - trigger: sun.sunrise
  conditions:
    - condition: zone.occupancy_is_not_detected
      options:
        zone: zone.home
  actions:
    - action: light.turn_off
      target:
        entity_id: light.porch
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



- [检测到地理区域有人](/home-assistant/conditions/zone.occupancy_is_detected/)：测试一个或多个地理区域是否有人。




- [不在地理位置区域中](/home-assistant/conditions/zone.not_in_zone/)：测试一个或多个人员或设备跟踪器是否不在某个地理位置区域中。

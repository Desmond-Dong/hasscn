---
title: 时间模式
trigger: time_pattern
domain: homeassistant
description: 按定义的时间间隔周期性触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - time
  - homeassistant
search: false
---

# 时间模式

当你希望自动化按重复的时间表运行时，**时间模式**（Time pattern）触发器非常有用。当固定时间不够用时可以使用它，例如每 5 分钟一次、每小时整点一次，或每天每小时的第 15 分钟一次。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当**（When）部分，选择 **添加触发器**。
4. 选择要添加的触发器类型。
5. 选择 **时间模式**。
6. 输入 **小时**、**分钟** 或 **秒** 的值。
7. 选择 **保存**。

### 用户界面中的选项

- **`Hours`**：可选的小时模式。
- **`Minutes`**：可选的分钟模式。
- **`Seconds`**：可选的秒模式。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。



当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#time-pattern-triggers)。

在 YAML 中，使用 `trigger: time_pattern`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: time_pattern
  minutes: "/5"
```

</details>

这将每 5 分钟运行一次。

### YAML 中的选项

- **`trigger`**（`string`，必需）：触发器类型。对于此触发器，使用 `time_pattern`。
- **`hours`**（`string`，可选）：可选的小时模式。
- **`minutes`**（`string`，可选）：可选的分钟模式。
- **`seconds`**（`string`，可选）：可选的秒模式。

## 了解更多

- 使用 `*` 匹配任意值。
- 使用 `/n` 匹配能被 `n` 整除的值，例如 `/5` 表示每 5 分钟。
- 支持前导零。例如，`"05"` 和 `5` 都匹配第 5 分钟。
- 如果设置了 `hours` 而未设置 `minutes`，Home Assistant 将使用第 `0` 分钟。如果设置了 `minutes` 而未设置 `seconds`，Home Assistant 将使用第 `0` 秒。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

此触发器没有可更改的目标实体。要测试它，请设置 `minutes: "/1"`，这样自动化将每分钟运行一次。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：每 15 分钟刷新一个实体

如果你需要定期刷新，此自动化会每 15 分钟更新一个实体。

- **触发器**：时间模式
  - **分钟**：`/15`
- **动作**：更新实体

<details>
<summary>每 15 分钟刷新实体的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Refresh the weather entity every 15 minutes"
  triggers:
    - trigger: time_pattern
      minutes: "/15"
  actions:
    - action: homeassistant.update_entity
      target:
        entity_id: weather.home
```

</details>

</details>

### 自动化：每小时第 15 分钟发送提醒

如果你需要在白天重复提醒，此自动化会在每小时第 15 分钟发送一条消息。

- **触发器**：时间模式
  - **分钟**：`15`
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>每小时提醒的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Send an hourly reminder at 15 minutes past"
  triggers:
    - trigger: time_pattern
      minutes: 15
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "This is your hourly reminder."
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



- [时间](/home-assistant/triggers/time/)：在特定时间，或根据日期/时间辅助元素或时间戳样式的传感器触发。




- [Home Assistant](/home-assistant/triggers/homeassistant/)：在 Home Assistant 启动或关闭时触发。

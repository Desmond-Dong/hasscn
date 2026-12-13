---
title: 标签（Tag）
trigger: tag
domain: tag
description: 当标签被扫描时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - event
search: false
---

# 标签（Tag）

当标签被扫描时，**标签（Tag）**触发器会触发。使用它可以通过 NFC 标签、标签读取器或其他在 Home Assistant 中触发标签扫描的集成来启动自动化。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要通过标签创建自动化：

1. 进入 **设置** > **标签**。
2. 打开要使用的标签的操作菜单。
3. 选择 **创建自动化**。

要在自动化编辑器中使用此触发器：

1. 进入 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当……时** 部分，选择 **添加触发器**。
4. 选择要添加的触发器类型。
5. 选择 **标签**。
6. 在 **标签** 中，选择应启动自动化的标签。
7. 选择 **保存**。

### 界面中的选项

- **`Tag`**（必需）：扫描后启动自动化的标签。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。



当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#tag-triggers)。

在 YAML 中，使用 `trigger: tag`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: tag
  tag_id: "A7-6B-90-5F"
```

</details>

当 ID 为 `A7-6B-90-5F` 的标签被扫描时，此配置会运行。

要仅在标签被特定设备或扫描器扫描时触发，请添加 `device_id`。

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: tag
  tag_id: "A7-6B-90-5F"
  device_id: 0e19cd3cf2b311ea88f469a7512c307d
```

</details>

您也可以提供多个标签 ID 或设备 ID。

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: tag
  tag_id:
    - "A7-6B-90-5F"
    - "04-B1-C6-62-2F-64-80"
  device_id:
    - 0e19cd3cf2b311ea88f469a7512c307d
    - 1234567890abcdef1234567890abcdef
```

</details>

### YAML 中的选项

- **`trigger`**（`string`，必需）：触发器类型。对于此触发器，使用 `tag`。
- **`tag_id`**（`[string, list]`，必需）：要监听的标签 ID。可以使用一个标签 ID 或标签 ID 列表。
- **`device_id`**（`[string, list]`，可选）：必须扫描该标签的设备或扫描器的 ID。可以使用一个设备 ID 或设备 ID 列表。如果省略，任何扫描该标签的设备都可以启动自动化。

## 了解更多

- 此触发器监听 `tag_scanned` 事件。
- 在 YAML 中，`device_id` 将触发器限制为来自特定设备或扫描器的扫描。
- 可视化编辑器允许您选择标签。要通过 `device_id` 限制触发器，请在 YAML 中编辑自动化。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

对于此触发器，扫描您选择的标签以测试自动化。要查看标签扫描数据，请打开 [![Open **设置** > **工具** > **事件** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_events.svg)](https://my.home-assistant.io/redirect/tools_events/)，选择 **监听事件**，并订阅 `tag_scanned`。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：扫描标签时打开灯

将标签放置在入口或房间附近，扫描它即可打开灯。

- **触发器**：标签
  - **标签**：入口标签
- **动作**：打开灯
  - **目标**：入口灯

<details>
<summary>扫描标签时打开灯的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn on the entry light from a tag"
  triggers:
    - trigger: tag
      tag_id: "A7-6B-90-5F"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.entry
```

</details>

</details>

### 自动化：仅当特定扫描器读取标签时运行动作

如果多个设备可以扫描同一个标签，请在 YAML 中使用 `device_id`，使其仅在特定扫描器读取标签时运行自动化。

- **触发器**：标签
  - **标签**：音乐标签
  - device_id: 0e19cd3cf2b311ea88f469a7512c307d（在 YAML 中添加）
- **动作**：打开开关
  - **目标**：音乐播放器电源

<details>
<summary>从特定标签扫描器运行动作的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn on music from the living room tag reader"
  triggers:
    - trigger: tag
      tag_id: "A7-6B-90-5F"
      device_id: 0e19cd3cf2b311ea88f469a7512c307d
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.music_player_power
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



- [收到手动事件](/home-assistant/triggers/event/)：当 Home Assistant 事件总线上触发某个事件时触发。

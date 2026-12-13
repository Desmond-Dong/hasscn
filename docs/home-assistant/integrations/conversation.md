---
title: Conversation
ha_release: 0.7
ha_domain: conversation
ha_integration_type: entity
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
  - '@synesthesiam'
  - '@arturpragacz'
description: 如何与 Home Assistant 进行对话的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Conversation** 集成 允许你与 Home Assistant 进行对话。你可以通过在前端按下麦克风（仅支持部分浏览器（不支持 iOS））来对话，也可以通过调用 `conversation.process` 动作并传入转录文本来对话。

<p class='img'>
  <img src="/home-assistant/images/screenshots/voice-commands.png" />
  Home Assistant 中对话界面的截图。
</p>

```yaml
# Example base configuration.yaml entry
conversation:
```

## 默认句子

默认情况下，支持一组[社区贡献的句子](https://github.com/home-assistant/intents/)，且支持的[语言列表](https://contributors.home-assistant.io/translate/voice/languages/)在不断增长。

在英语中，如果你有一个名为 “bedroom” 的区域，你可以说 “turn on kitchen lights” 或 “turn off lights in the bedroom” 之类的话。

## 句子触发器

<a id="sentence-wildcards"></a>
<a id="inline-number-ranges"></a>

当 Assist 匹配到你说出或输入的句子时，要启动自动化，请使用[**句子**触发器](/home-assistant/triggers/conversation/)。它还解释了通配符和数字范围。

## 添加自定义句子

你可以添加自己的[句子模板](https://contributors.home-assistant.io/translate/voice/template-syntax/)，来教 Home Assistant 认识新的句子。这些句子可以与[内置意图](https://contributors.home-assistant.io/core/internals/built-in-intents/)配合使用，也可以通过[意图脚本集成](/home-assistant/integrations/intent_script/)定义自定义 intents 来触发自定义动作。

要开始使用，请在你的 Home Assistant `config` 目录中创建 `custom_sentences/<language>` 目录，其中 `<language>` 是你所用语言的[语言代码](https://contributors.home-assistant.io/translate/voice/languages/)，例如英语的 `en`。这些 YAML 文件会自动合并，并且可以包含意图、列表或扩展规则。

以一个英语示例来说，创建文件 `config/custom_sentences/en/temperature.yaml` 并添加：

```yaml
# Example temperature.yaml entry
language: "en"
intents:
  CustomOutsideHumidity:
    data:
      - sentences:
          - "What is the humidity outside"
```

要教 Home Assistant 如何处理自定义的 `CustomOutsideHumidity` intent，请在你的 `configuration.yaml` 文件中创建一个 `intent_script` 条目：

```yaml
# Example configuration.yaml entry
intent_script:
  CustomOutsideHumidity:
    speech:
      text: "It is currently {{ states('sensor.outside_humidity') }} percent humidity outside."
```

更复杂的[动作](/home-assistant/docs/automation/building-blocks/)可以在 `intent_script` 中完成，例如执行动作和触发事件。

## 扩展内置意图

也可以扩展内置 intents，例如 `HassTurnOn` 和 `HassTurnOff`。

例如，创建文件 `config/custom_sentences/en/on_off.yaml` 并添加：

```yaml
# Example on_off.yaml entry
language: "en"
intents:
  HassTurnOn:
    data:
      - sentences:
          - "engage [the] kitchen lights"
        slots:
          name: "kitchen lights"
  HassTurnOff:
    data:
      - sentences:
          - "disengage [the] kitchen lights"
        slots:
          name: "kitchen lights"
```

现在当你说 “engage the kitchen lights” 时，它会打开一个名为 “kitchen lights” 的灯。说 “disengage kitchen lights” 则会将其关闭。

让我们把这个扩展到其他实体。内置的 `{name}` 和 `{area}` 列表包含你的 Home Assistant 实体和区域的名称。

将 `{name}` 添加到 `config/custom_sentences/en/on_off.yaml`：

```yaml
# Example on_off.yaml entry
language: "en"
intents:
  HassTurnOn:
    data:
      - sentences:
          - "engage [the] {name}"
  HassTurnOff:
    data:
      - sentences:
          - "disengage [the] {name}"
```

现在你可以对任意实体执行 “engage” 或 “disengage” 了。

最后，让我们添加用于打开和关闭特定区域内灯光的句子：

```yaml
# Example on_off.yaml entry
language: "en"
intents:
  HassTurnOn:
    data:
      - sentences:
          - "engage [the] {name}"
      - sentences:
          - "engage [all] lights in [the] {area}"
        slots:
          name: "all"
          domain: "light"
  HassTurnOff:
    data:
      - sentences:
          - "disengage [the] {name}"
      - sentences:
          - "disengage [all] lights in [the] {area}"
        slots:
          name: "all"
          domain: "light"
```

现在可以说 “engage all lights in the bedroom”，这会打开名为 “bedroom” 的区域内的所有灯光。

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/)以查看来自其他集成的触发器。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 对话自动化示例

借助[**句子**触发器](/home-assistant/triggers/conversation/)，你可以通过向 Assist 说出或输入一个句子来启动自动化。这里有一个点子可以帮助你入门。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：回答车库门是否打开

当你问 Assist “Is the garage door open?” 时，此自动化会用车库门的当前状态来回答，例如 “The garage door is closed.”。

- **触发器**：句子
  - **句子**：`Is the garage door open`
- **动作**：设置对话响应
  - **设置对话响应**：`The garage door is {{ states('cover.garage_door') }}.`

<details>
<summary>回答车库门是否打开的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Answer whether the garage door is open"
  triggers:
    - trigger: conversation
      command: "Is the garage door open"
  actions:
    - set_conversation_response: >
        The garage door is {{ states('cover.garage_door') }}.
```

</details>

</details>

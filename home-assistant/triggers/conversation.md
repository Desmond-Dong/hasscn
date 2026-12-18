> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 句子

当您想通过语音或向 Assist 输入文字来启动自动化时，**句子**触发器非常有用。您可以选择一个或多个句子，当您说出或输入其中之一时，触发器就会做出反应。例如，您可以说"it's party time"来启动派对场景，或者询问"is the garage door open"并让 Assist 回答。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open 设置 > 自动化与场景 in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 搜索并选择**句子**触发器。
5. 在**添加句子**中，输入应启动自动化的句子，然后选择**添加句子** \[mdi:plus]。
   - 不要使用标点符号，例如问号。
   - 要添加更多句子，请重复此步骤。每个句子都会启动自动化。
6. 可选：要让 Assist 回答，请添加[**设置对话响应**](/home-assistant/actions/set_conversation_response/index.md)动作。
7. 选择**保存**。

### 用户界面中的选项

- **`Add sentence`**（必需）：启动自动化的句子。您可以添加多个句子。不要使用标点符号。要删除句子，请选择其旁边的**删除句子** \[mdi:close]。

## 编写句子

句子使用与自定义句子相同的[模板句子语法](https://contributors.home-assistant.io/translate/voice/template-syntax/)。使用方括号表示可选词，使用带 `|` 的圆括号表示备选项：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: conversation
  command:
    - "[it's ]party time"
    - "happy (new year|birthday)"
```

</details>

第一个句子同时匹配"party time"和"it's party time"。第二个句子同时匹配"happy new year"和"happy birthday"。当 Assist 匹配句子时，它会忽略标点符号和大小写。

### 句子通配符

您可以使用列表作为通配符来从匹配的句子中捕获文本。捕获的文本可在 `trigger.slots` 中使用。例如，对于句子 `play {album} by {artist}`，`trigger.slots.album` 包含专辑名称。有关完整数据（包括 `trigger.details`），请参阅[句子触发器](/home-assistant/docs/automation/trigger-data/index.md#sentence-triggers)。

通配符采用贪婪匹配。如果通配符捕获的文本比您预期的多，请在通配符周围添加单词以使句子更具体。

### 内联数字范围

要匹配数字，请使用类似 `{0..100:brightness}` 的范围。这会匹配从 `0` 到 `100` 的数字，并将值存储在 `brightness` 槽位中。它适用于数字和单词，因此句子 `set brightness to {0..100:brightness} percent` 同时匹配"set brightness to 50 percent"和"set brightness to fifty percent"。

在这两种情况下，`trigger.slots.brightness` 都是 `50`。要获取说出或输入的文本，请使用 `trigger.details`，例如 `trigger.details.brightness.text`。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md)。

当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/index.md#trigger-properties)。

在 YAML 中，使用 `trigger: conversation`。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: conversation
  command: "[it's ]party time"
```

</details>

当您说出或输入"party time"或"it's party time"时，此配置会运行。

### YAML 中的选项

- **`trigger`**（`string`，必需）：触发器类型。对于此触发器，请使用 `conversation`。
- **`command`**（`[string, list]`，必需）：启动自动化的句子或句子列表。请使用[模板句子语法](https://contributors.home-assistant.io/translate/voice/template-syntax/)，并且不要使用标点符号。

## 谨记

- 此触发器适用于您通过 assistant 与之对话的每个 对话代理。例如，它也适用于 [OpenAI](/home-assistant/integrations/openai_conversation/index.md) 和 [Google Gemini](/home-assistant/integrations/google_generative_ai_conversation/index.md) 集成的对话代理。Home Assistant 会在对话代理获取句子之前检查您的句子触发器。这不依赖于**优先在本地处理命令**。
- 对于 Home Assistant 以外的对话代理，句子触发器在两种情况下不会运行。当您直接调用对话代理时（例如使用 `conversation.process` 动作），它们不会运行。当您回答对话代理的后续问题时，它们也不会运行。
- Home Assistant 会在内置句子之前检查句子触发器。如果您的句子同时匹配内置命令（例如"turn on the kitchen lights"），则您的自动化会代替内置命令运行。
- 多个自动化可以使用相同的句子。它们都会运行。Assist 会使用其中一个自动化通过**设置对话响应**设置的第一个响应进行回答。如果它们都没有设置响应，Assist 会回答"Done"。
- 有关此触发器传递给您的条件和动作的数据（例如 `trigger.sentence` 和 `trigger.slots`），请参阅[句子触发器](/home-assistant/docs/automation/trigger-data/index.md#sentence-triggers)。

## 自己动手试试

准备好测试了吗？前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/index.md#viewing-the-traces-of-an-automation)。

对于此触发器，打开 Assist 并说出或输入您的句子之一。有关完整的操作步骤，请参阅[添加自定义句子以触发自动化](/home-assistant/voice_control/custom_sentences/index.md)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：回答车库门是否打开

当您询问 Assist"Is the garage door open?"时，此自动化会以车库门的当前状态进行回答，例如"The garage door is closed."。

- **触发器**：句子
  - **句子**：`Is the garage door open`
- **动作**：设置对话响应
  - **设置对话响应**：`The garage door is {{ states('cover.garage_door') }}.`

<details>
<summary>回答车库门是否开启的 YAML 示例</summary>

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

### 自动化：播放某位艺术家的专辑

当您说出"play"加上专辑名称、"by"以及艺术家名称时，在客厅音箱上播放该专辑。通配符会捕获这两个名称。此示例使用 [Music Assistant](/home-assistant/integrations/music_assistant/index.md) 集成的**播放媒体**动作，该集成可以按名称查找专辑。

- **触发器**：句子
  - **句子**：`play {album} by {artist}`
- **动作**：播放媒体（Music Assistant）
  - **目标**：客厅音箱（`media_player.living_room_speaker`）
  - **媒体 ID**：`{{ trigger.slots.album }}`
  - **媒体类型**：专辑
  - **艺术家名称**：`{{ trigger.slots.artist }}`

<details>
<summary>播放某位艺术家的专辑的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Play an album by an artist"
  triggers:
    - trigger: conversation
      command: "play {album} by {artist}"
  actions:
    - action: music_assistant.play_media
      target:
        entity_id: media_player.living_room_speaker
      data:
        media_id: "{{ trigger.slots.album }}"
        media_type: album
        artist: "{{ trigger.slots.artist }}"
```

</details>

</details>

## 仍然没有解决？

要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 **未触发** 的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖，说明你正在使用的触发器以及期望发生的情况，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。
:::

## 相关触发器

探索相关触发器：

- [收到手动事件](/home-assistant/triggers/event/index.md)：当 Home Assistant 事件总线上触发某个事件时触发。

- [Webhook](/home-assistant/triggers/webhook/index.md)：当 Home Assistant 收到发送到 webhook 地址的网络请求时触发。

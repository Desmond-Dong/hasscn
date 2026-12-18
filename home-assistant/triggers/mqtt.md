> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 收到 MQTT 消息

当 Home Assistant 在特定的 MQTT 主题上收到消息时，**收到 MQTT 消息**触发器会触发自动化。当某个设备或服务发布的 MQTT 消息你想在自动化中使用，且该设备尚未由实体（entity）表示时，可以使用此触发器。

:::note
此触发器直接监听 MQTT 主题。它与 [MQTT 设备触发器](/home-assistant/integrations/device_trigger.mqtt/index.md)不同，后者是作为 MQTT 设备的一部分被发现的，并在可视化自动化编辑器中显示为设备触发器。
:::

## 前提条件

必须已设置 [MQTT 集成](/home-assistant/integrations/mqtt/index.md)并连接到你的 MQTT 代理（broker）。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open 设置 > 自动化与场景 in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当……时** 部分，选择 **添加触发器**。
4. 搜索并选择 **收到 MQTT 消息**。
5. 可选：选择 **载荷（Payload）** 并输入触发器触发前必须匹配的载荷。
6. 在 **主题** 中，输入要监听的 MQTT 主题。
7. 选择 **保存**。

### UI 中的选项

- **`Topic`**（必需）：要监听的 MQTT 主题。
- **`Payload`**（可选）：可选的载荷，触发器触发前必须匹配。如果省略，触发器会对该主题上的任何消息触发。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md)。

当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/index.md#mqtt-triggers)。

在 YAML 中，使用 `trigger: mqtt`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: mqtt
  topic: "living_room/switch/ac"
  payload: "on"
```

</details>

当在 `living_room/switch/ac` 主题上收到消息 `on` 时，此自动化会运行。

如果消息是 JSON，请使用 `value_template` 来选取要与 `payload` 进行比较的部分。下面的触发器仅在 `living_room/switch/ac` 上的消息是包含 `state` 键且值为 `on` 的有效 JSON 时才会触发。

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: mqtt
  topic: "living_room/switch/ac"
  payload: "on"
  value_template: "{{ value_json.state }}"
```

</details>

你可以在 `topic` 和 `payload` 中使用模板，例如配合[触发器变量](/home-assistant/docs/automation/trigger/index.md#trigger-variables)使用。`topic` 仅支持[受限模板](/home-assistant/docs/templating/limited-templates/index.md)。

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  trigger_variables:
    room: "living_room"
    node: "ac"
    value: "on"
  triggers:
    - trigger: mqtt
      topic: "{{ room ~ '/switch/' ~ node }}"
      payload: "{{ 'state:' ~ value }}"
```

</details>

### YAML 中的选项

- **`trigger`**（`string`，必需）：触发器类型。对于此触发器，使用 `mqtt`。
- **`topic`**（`string`，必需）：要监听的 MQTT 主题。支持受限模板。
- **`payload`**（`string`，可选）：消息必须具有的载荷。如果省略，该主题上的任何消息都会启动自动化。支持模板。
- **`value_template`**（`template`，可选）：在收到的消息与 `payload` 进行比较之前对其进行处理的模板。使用 `value_json` 访问 JSON 消息。
- **`encoding`**（`string`，可选，默认 `utf-8`）：消息载荷的编码。将其设置为空字符串（`""`）以接收原始字节，例如用于图像。
- **`qos`**（`integer`，可选，默认 `0`）：订阅时使用的 MQTT 服务质量等级。使用 `0`、`1` 或 `2`。

## 了解更多

- 如果未设置 **载荷**（`payload`），触发器会对配置的主题上的任何消息触发。
- `topic` 选项支持[受限模板](/home-assistant/docs/templating/limited-templates/index.md)，`payload` 选项支持模板。两者都在触发器设置时求值，不会为每条传入的 MQTT 消息重新求值。
- 默认情况下，MQTT 载荷按 `utf-8` 解码。如果载荷是二进制数据（例如图像或其他字节载荷），请在 YAML 中将 `encoding` 设置为空字符串。
- 如果传入的载荷包含有效的 JSON，触发器数据将包含 `trigger.payload_json`。

## 自己动手试试

对于此触发器，没有可更改的目标实体。要测试它，请向该主题发布一条消息。你可以从 MQTT 集成中执行此操作：前往 [![Open 设置 > 设备与服务 in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，选择 **MQTT**，然后选择你的代理旁边的 \[mdi:cog-outline] **配置**。在 **发布数据包** 下，输入主题和载荷，然后选择 **发布**。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：通过 MQTT 按钮切换灯光

如果按钮或遥控器在按下时发布 MQTT 消息，此自动化会在 Home Assistant 收到匹配的载荷时切换灯光。

- **触发器**：收到 MQTT 消息
  - **主题**：`living_room/switch/action`
  - **载荷**：`single`
- **动作**：切换灯光

<details>
<summary>通过 MQTT 按钮切换灯光的 YAML 示例</summary>

<!-- Disable terminology test, because the MQTT trigger key is lowercase. -->

<!-- textlint-disable terminology -->

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Toggle the living room light from an MQTT button"
  triggers:
    - trigger: mqtt
      topic: "living_room/switch/action"
      payload: "single"
  actions:
    - action: light.toggle
      target:
        entity_id: light.living_room
```

</details>

<!-- textlint-enable terminology -->

</details>

### 自动化：从 JSON MQTT 消息发送通知

如果设备发布 JSON 数据，此自动化会在检查载荷之前使用值模板读取 `action` 字段。请在 YAML 中设置此示例，因为 `value_template` 是一个 YAML 选项。

- **触发器**：收到 MQTT 消息
  - **主题**：`living_room/remote`
  - **载荷**：`single`
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<!-- Disable terminology test, because the MQTT trigger key is lowercase. -->

<!-- textlint-disable terminology -->

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when the living room remote sends a single press"
  triggers:
    - trigger: mqtt
      topic: "living_room/remote"
      value_template: "{{ value_json.action }}"
      payload: "single"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The living room remote sent a single press."
```

</details>

<!-- textlint-enable terminology -->

## 仍然没有解决？

要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 **未触发** 的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖，说明你正在使用的触发器以及期望发生的情况，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。
:::

## 相关触发器

探索相关触发器：

- [收到手动事件](/home-assistant/triggers/event/index.md)：当 Home Assistant 事件总线上触发某个事件时触发。

- [状态已更改](/home-assistant/triggers/state/index.md)：当状态或某个属性发生更改时触发。

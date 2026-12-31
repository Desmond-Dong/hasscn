> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 设备被请求打开

当 Home Assistant 请求打开一台 Samsung TV 时，**设备被请求打开**触发器会触发。这种情况发生在自动化、脚本或用户界面调用打开动作并针对 Samsung TV 实体时。

当 Samsung TV 集成内置的 Wake-on-LAN（WoL）支持无法满足你的设置时，可以使用此触发器。例如，当电视连接到智能插排时、当电视型号不支持 WoL 时，或者当你希望在打开序列的同时运行其他动作时，比如打开连接的 AV 功放或调节房间灯光。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open 设置 > 自动化与场景 in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择**按类型**标签页。在**通用**下，选择**设备**。
5. 在**设备**下拉列表中，选择你的 Samsung TV。
6. 在**触发器**下拉列表中，选择**设备被请求打开**。
7. 选择**保存**。

### 用户界面中的选项

- **`Device`**（必需）：需要监视打开请求的 Samsung TV 媒体播放器设备。只能选择 Samsung TV 设备。
- **`Trigger`**（必需）：触发器**设备被请求打开**。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md)。

当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/index.md#trigger-properties)。

在 YAML 中，此触发器写作 `samsungtv.turn_on`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
triggers:
  - trigger: samsungtv.turn_on
    entity_id: media_player.samsung_smart_tv
```

</details>

每当 Home Assistant 要求 `media_player.samsung_smart_tv` 打开时，此触发器都会触发。

### YAML 中的选项

- **`trigger`**（`string`，必需）：触发器 `samsungtv.turn_on`。
- **`device_id`**（`string`，可选）：要监视的一个或多个 Samsung TV 设备的设备 ID。`device_id` 和 `entity_id` 中至少必须设置一个。要使用多个设备 ID，请以列表形式输入。
- **`entity_id`**（`string`，可选）：要监视的一个或多个 Samsung TV 实体的实体 ID。`device_id` 和 `entity_id` 中至少必须设置一个。要使用多个实体 ID，请以列表形式输入。

## 了解更多

- 要通过此触发器打开电视，请添加一个能够为电视供电的动作，例如 Wake-on-LAN、HDMI-CEC，或打开连接的智能插头。
- 此触发器在调用针对电视实体的[打开媒体播放器](/home-assistant/actions/media_player.turn_on/index.md)动作时触发，而不是在电视自行打开时（例如断电恢复后）触发。它表示来自 Home Assistant 的请求，而不是电视上的状态变化。
- 如果电视支持 Wake-on-LAN（WoL）并且已在集成中启用，Home Assistant 会自动尝试 WoL，无需此触发器。仅当你需要覆盖或补充该内置行为时才使用此触发器。
- 在使用此触发器手动发送 Wake-on-LAN 数据包之前，请先设置 [Wake-on-LAN 集成](/home-assistant/integrations/wake_on_lan/index.md)。
- 此触发器不包含**至少持续**选项或**触发条件**选项，这意味着它会在每次打开请求时立即触发，并且只针对单个设备，而不是一组设备。
- 对于连接到智能插排的 Samsung TV，此触发器是推荐的处理方式，因为在这种情况下电视无法仅通过 WoL 唤醒，必须先打开插排。

## 自己动手试试

准备好测试了吗？前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/index.md#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在唤醒电视之前先打开智能插排，以避免待机能耗浪费

当电视被请求打开时，此自动化会先打开电视所连接的智能插排，然后发送 Wake-on-LAN 数据包。这样可以避免让插排一直处于打开状态（否则会让所有连接的设备处于待机耗电状态），同时仍能确保在发送 WoL 数据包之前电视已通电。

- **触发器**：设备被请求打开
  - **目标设备**：`my_samsungtv_device_id`
- **动作**：打开开关
  - **目标**：客厅 AV 插排
- **动作**：等待一段时间（延迟）
  - **时长**：`5` 秒
- **动作**：发送 magic packet
  - **MAC 地址**：`AA:BB:CC:DD:EE:FF`

<details>
<summary>YAML 示例：当电视被请求打开时打开智能插排并发送 WoL 数据包</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn on AV strip and wake TV on turn-on request"
  triggers:
    - trigger: samsungtv.turn_on
      device_id: my_samsungtv_device_id
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.living_room_av_strip
    - delay:
        seconds: 5
    - action: wake_on_lan.send_magic_packet
      data:
        mac: "AA:BB:CC:DD:EE:FF"
```

</details>

</details>

## 仍然没有解决？

要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 **未触发** 的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖，说明你正在使用的触发器以及期望发生的情况，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。
:::

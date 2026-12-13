---
title: 请求打开电视
trigger: webostv.turn_on
domain: webostv
description: 当一台或多台 LG webOS 电视被请求打开时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - media_player.turned_on
search: false
---

# 请求打开电视

**请求打开电视**触发器（trigger）会在 Home Assistant 请求 LG webOS 电视开机时触发。使用它来响应该请求并执行实际的开启步骤，例如发送 Wake-on-LAN 数据包或 HDMI-CEC 命令。

LG webOS 电视无法由集成（integration）本身直接开机。相反，当有内容（自动化、脚本或用户界面）调用电视的开启动作时，Home Assistant 会触发此触发器。然后，您可以使用自动化来运行电视所支持的任意开启方式。如果没有这样的自动化，电视在关闭状态下会显示为不可用。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当…时** 部分，选择 **添加触发器**。
4. 搜索 **请求打开电视** 并选择它。
5. 在 **设备**、**实体** 或两者中，选择您要监控的 LG webOS 电视。
6. 选择 **保存**。

### 用户界面中的选项

至少选择一个设备或实体。

- **`Devices`**：要监控的 LG webOS 电视。必须至少设置 `device_id` 或 `entity_id` 之一。
- **`Entities`**：要监控的 LG webOS 电视媒体播放器。必须至少设置 `device_id` 或 `entity_id` 之一。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，此触发器写作 `webostv.turn_on`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: webostv.turn_on
  entity_id: media_player.lg_webos_tv
```

</details>

每当 Home Assistant 请求 `media_player.lg_webos_tv` 开机时，都会触发此触发器。

### YAML 中的选项

- **`trigger`**（`string`，必需）：触发器类型。对于此触发器，请使用 `webostv.turn_on`。
- **`device_id`**（`[string, list]`，可选）：要监控的 LG webOS 电视的一个或多个设备 ID。必须至少设置 `device_id` 或 `entity_id` 之一。
- **`entity_id`**（`[string, list]`，可选）：要监控的 LG webOS 电视媒体播放器的一个或多个实体 ID。必须至少设置 `device_id` 或 `entity_id` 之一。

## 了解更多

- 此触发器在 Home Assistant _请求_ 电视开机时触发，而不是在电视报告已开机时触发。若要响应电视实际报告已开机，请改用 [媒体播放器已开启](/home-assistant/triggers/media_player.turned_on/)。
- 要从此触发器开启电视，请添加一个能够为其供电开机的动作，例如 [Wake-on-LAN](/home-assistant/integrations/wake_on_lan/) 或 [HDMI-CEC](/home-assistant/integrations/hdmi_cec/)。
- 对于 Wake-on-LAN，请在电视的 **网络** 设置中启用 **LG Connect Apps**，或在较旧型号的 **常规** 设置中启用 **Mobile App**。具体设置名称因型号和 webOS 版本而异。
- 当电视通过以太网连接到您的网络时，Wake-on-LAN 效果最佳，并且通常仅在 Home Assistant 与电视处于同一网络时才能工作。
- 在电视的设备页面上，此触发器显示为 **设备被请求开启**。其工作方式相同。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：使用 Wake-on-LAN 开启电视

当有内容请求 LG webOS 电视开机时，发送一个 Wake-on-LAN 魔术数据包以通过网络为其开机。使用此示例前，请先设置 [Wake-on-LAN 集成](/home-assistant/integrations/wake_on_lan/)。

- **触发器**：请求打开电视
  - **实体**：客厅 LG 电视（`media_player.lg_webos_tv`）
- **动作**：发送魔术数据包
  - **MAC 地址**：`AA:BB:CC:DD:EE:FF`

<details>
<summary>使用 Wake-on-LAN 开启电视的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn on LG webOS TV with Wake-on-LAN"
  triggers:
    - trigger: webostv.turn_on
      entity_id: media_player.lg_webos_tv
  actions:
    - action: wake_on_lan.send_magic_packet
      data:
        mac: "AA:BB:CC:DD:EE:FF"
```

</details>

</details>

### 自动化：当电视被请求开启时发送通知

当有内容请求 LG webOS 电视开机时，向您的手机发送通知。

- **触发器**：请求打开电视
  - **实体**：客厅 LG 电视（`media_player.lg_webos_tv`）
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>当电视被请求开启时发送通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when LG webOS TV is requested to turn on"
  triggers:
    - trigger: webostv.turn_on
      entity_id: media_player.lg_webos_tv
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The living room TV was requested to turn on."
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



- [媒体播放器已开启](/home-assistant/triggers/media_player.turned_on/)：当一个或多个媒体播放器开启时触发。

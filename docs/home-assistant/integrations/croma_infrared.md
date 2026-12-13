---
title: Croma 红外
ha_categories:
  - media_entertainment.tv_streaming
ha_release: 2026.12
ha_iot_class: Assumed State
ha_codeowners:
  - '@Dr-Blank'
ha_domain: croma_infrared
ha_config_flow: true
ha_platforms:
  - diagnostics
  - media_player
ha_integration_type: device
ha_quality_scale: platinum
ha_category:
  - TV & streaming
description: 使用红外发射器控制 Croma 电视的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Croma 红外

**Croma Infrared** integration lets you control a Croma Google TV using any infrared emitter previously configured in Home Assistant. Croma TVs are sold in India by Croma, the Tata Group electronics retailer.

Use case: Home Assistant can turn the TV off at bedtime, pause it when someone rings the doorbell, or open YouTube, Netflix, or Prime Video as part of a scene, without needing the TV on your network.

Because infrared is one-way, the integration cannot read the TV's state. It uses assumed states: it remembers the last command it sent and restores that state after a restart.

## Supported devices

The integration was verified with the following TV, using the Google TV remote shipped with it:

- Croma 43-inch 4K UHD QLED Google TV, 2026 model (CREL043UGQ024652)

Croma ships the same remote with its other 2026 Google TV models, so they are likely to work too.

If your TV does not respond, or you want another Croma remote supported, [open an issue](https://github.com/home-assistant/core/issues) and include IR signals captured from your remote.

## Prerequisites

此集成需要一个已在 Home Assistant 中设置完成、并提供 [红外](/home-assistant/integrations/infrared/) 实体 的红外遥控适配器（代理）。有关可以使用的遥控适配器，请参阅 [红外遥控适配器](/home-assistant/connectivity/infrared/#infrared-remote-adapters)。

For example, you can use an ESPHome device with an IR LED pointed at your TV.

## 配置

要将 Croma 红外 device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=croma_infrared)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=croma_infrared) 按钮。

- 搜索 **Croma 红外** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Infrared emitter`**：The infrared emitter entity used to send commands to the TV. This must be an entity provided by a hardware integration, such as ESPHome, that has already been set up with an infrared emitter.

## Reconfiguring the integration

If you replace your infrared emitter, you can switch the TV to the new one without removing and re-adding the integration.

1. Go to [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/).
2. Find the **Croma Infrared** integration and select it.
3. Next to the TV, select the three dots [mdi:dots-vertical] menu and choose **Reconfigure**.
4. Select the infrared emitter you want to use, then select **Submit**.

As during setup, an infrared emitter can only be used for one Croma TV.

## Supported functionality

The **Croma Infrared** integration provides the following entity.

### Media player

- **Croma TV**
  - **Description**: Represents the TV and lets you control it over infrared.
  - **Supported features**: Turn on, turn off, volume up, volume down, mute, play, pause, stop, and select source.
  - **Sources**: YouTube, Netflix, Prime Video, and Live TV. Selecting a source sends the matching app key from the remote, which opens that app on the TV.

## Croma Infrared automation examples

You can use the TV in automations like any other media player.
Here are a few ideas to get you started.

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### Automation: Turning off the TV at bedtime

If the TV is still on late at night, turn it off.

- **Trigger**: Time: 23:30
- **Condition**: State: Croma TV is on
- **Action**: Turn off media player
  - **Target**: Croma TV (`media_player.croma_tv`)

<details>
<summary>睡前关闭电视的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn off the TV at bedtime"
  triggers:
    - trigger: time
      at: "23:30:00"
  conditions:
    - condition: state
      entity_id: media_player.croma_tv
      state: "on"
  actions:
    - action: media_player.turn_off
      target:
        entity_id: media_player.croma_tv
```

</details>

</details>

### Automation: Pausing the TV when the doorbell rings

When someone presses the doorbell, pause what is playing so you don't miss anything.

- **Trigger**: State: Doorbell (`binary_sensor.doorbell`) changes to on
- **Action**: Pause media
  - **Target**: Croma TV (`media_player.croma_tv`)

<details>
<summary>门铃响时暂停电视的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Pause the TV when the doorbell rings"
  triggers:
    - trigger: state
      entity_id: binary_sensor.doorbell
      to: "on"
  actions:
    - action: media_player.media_pause
      target:
        entity_id: media_player.croma_tv
```

</details>

</details>

## Data updates

The integration does not poll the TV. After sending a command, it updates the media player entity to reflect the expected result.

## Known limitations

- Home Assistant cannot read the actual state of the TV, such as whether it is on or what the current volume is.
- The TV has a single power key that switches between on and off. Turning the TV on and turning it off both send that key, so if the TV and Home Assistant disagree, the command does the opposite of what you asked for.
- The mute key also switches between muted and unmuted, with the same effect when the states disagree.
- Presses on the physical remote are not tracked. Using the remote directly leaves the media player showing whatever state Home Assistant last set.
- Volume control is step-based only. You cannot set an absolute volume level.
- Sources are apps opened by the remote's app keys. The TV's HDMI inputs cannot be selected directly, because the remote only has a key that opens the input menu.
- Mute and the current source are not restored after a restart.

## Troubleshooting

<details>
<summary>电视不响应命令</summary>

### Symptom: Commands from Home Assistant have no effect on the TV

You use the media player in Home Assistant, but the TV does not react.

#### Description

The infrared signal does not reach the TV. Infrared needs a clear line of sight between the emitter and the TV's IR window, which is usually at the bottom edge of the screen.

#### Resolution

1. Make sure the emitter points at the TV and nothing blocks the path.
2. Move the emitter closer to the TV and try again.
3. Check that the infrared emitter entity is available in Home Assistant.
4. Press a key on the physical remote to check that the TV accepts infrared commands. The standby light on the TV usually blinks when it receives a command.

</details>

<details>
<summary>Home Assistant 中的电视状态不正确</summary>

### Symptom: Home Assistant shows the TV as on while it is off, or the other way around

#### Description

The integration uses assumed state. Using the physical remote, or a command that did not reach the TV, makes the TV and Home Assistant disagree.

#### Resolution

1. Repeat the command that matches what Home Assistant shows. For example, if Home Assistant shows the TV as on but the TV is off, turn the media player on. The power key turns the TV on, and both agree again.

</details>

## Removing the integration

This integration follows standard integration removal.

### 从 Home Assistant 中移除集成实例

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择集成卡片。
2. 在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择**删除**。
   - 根据集成的不同，条目会列在以下标题之一下方：
     - **设备**
     - **集线器**
     - **服务**
     - **集成条目**
3. 要确认，请选择**删除**。
   - Home Assistant 还会删除该条目的设备和实体。
4. 如果 Home Assistant 要求你重启，请[重启 Home Assistant](/home-assistant/common-tasks/general/restarting/#restarting-home-assistant)。
5. 如果 Home Assistant 询问是否也删除应用凭据，请选择**移除**或**保留**。
   - 如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。
   - 要稍后删除它们，请参阅[删除应用凭据](/home-assistant/integrations/application_credentials/#deleting-application-credentials)。

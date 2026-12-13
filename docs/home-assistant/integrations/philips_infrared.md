---
title: Philips 红外
ha_categories:
  - media_entertainment.tv_streaming
ha_release: 2026.11
ha_iot_class: Assumed State
ha_codeowners:
  - '@javitonino'
ha_domain: philips_infrared
ha_config_flow: true
ha_platforms:
  - media_player
ha_integration_type: device
ha_quality_scale: silver
ha_category:
  - TV & streaming
description: 使用红外发射器控制 Philips 电视的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Philips 红外

**Philips 红外**集成 集成（integration）让你可以使用 Home Assistant 中已配置好的任意红外发射器来控制 Philips 电视。它非常适合未连接到你的网络的 Philips 电视，或者当你希望像使用遥控器一样控制电视时使用。

由于该集成通过红外通信，它以单向、“发出即忘”的方式工作：命令会发送到电视，但没有反馈通道来确认电视的当前状态。因此，该集成使用假定状态（assumed state）。

如果你的 Philips 电视已连接到网络并支持 jointSPACE API，你也可以使用 [Philips TV](/home-assistant/integrations/philips_js/) 集成，它可以读取电视的状态。

## 集成的使用方式

设置完成后，你可以像使用遥控器一样从 Home Assistant 控制 Philips 电视，并将其纳入你的自动化中。例如，你可以：

- 从仪表盘打开或关闭电视。
- 无需寻找遥控器即可更改音量或频道。
- 当你与语音助手对话时，暂停正在观看的内容。

## 支持的设备

该集成支持可以使用标准 Philips RC-6 红外协议控制的 Philips 电视。

## 前提条件

此集成需要一个已在 Home Assistant 中设置完成、并提供 [红外](/home-assistant/integrations/infrared/) 实体 的红外遥控适配器（代理）。有关可以使用的遥控适配器，请参阅 [红外遥控适配器](/home-assistant/connectivity/infrared/#infrared-remote-adapters)。

要发送命令，你需要一个红外发射器。例如，你可以使用一个 ESPHome 设备，将其红外 LED 对准你的 Philips 电视。

## 配置

要将 Philips 红外 device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=philips_infrared)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=philips_infrared) 按钮。

- 搜索 **Philips 红外** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Infrared emitter`**：用于向 Philips 电视发送命令的红外发射器实体。这必须是由硬件集成（例如 ESPHome）提供的实体，并且该实体已设置为红外发射器。每个红外发射器只能用于一台 Philips 电视。

要控制多台 Philips 电视，请为每台电视再次添加该集成，并每次选择不同的红外发射器。

## 支持的功能

### 媒体播放器

该集成为你的电视创建一个媒体播放器实体。

- **Philips TV**
  - **描述**：代表 Philips 电视，并允许你使用红外命令控制它。
  - **支持的功能**：打开、关闭、音量增大、音量减小、静音、频道加、频道减、播放、暂停和停止。
  - **备注**：媒体播放器的下一曲和上一曲控制用于切换频道加和频道减。由于该集成无法得知真实状态，媒体播放器的状态跟随从 Home Assistant 发送的最后一条命令。

## Philips 红外自动化示例

以下示例展示了如何自动化 Philips 电视。更多想法，请参阅媒体播放器[动作参考](/home-assistant/integrations/media_player/#list-of-actions)。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：与语音助手对话时暂停电视

- **触发器**：卫星设备开始聆听
  - **目标**：客厅语音助手（`assist_satellite.living_room`）
- **动作**：暂停媒体
  - **目标**：Philips 电视（`media_player.philips_tv`）

<details>
<summary>与语音助手说话时暂停电视的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Pause the TV when the voice assistant listens"
  triggers:
    - trigger: assist_satellite.listening
      target:
        entity_id: assist_satellite.living_room
  actions:
    - action: media_player.media_pause
      target:
        entity_id: media_player.philips_tv
```

</details>

</details>

## 已知限制

- 媒体播放器使用假定状态，这意味着 Home Assistant 无法读取电视的实际状态。状态显示的是从 Home Assistant 发送的最后一条命令，因此当你使用电视遥控器或命令未到达电视时，状态会不同步。
- Philips 电视只有一个电源切换命令，因此打开电视和关闭电视发送的是同一个命令。如果 Home Assistant 显示电视为开启状态而它实际上已关闭，关闭命令会将其打开，反之亦然。在自动化中使用这些动作时请牢记这一点。
- 静音也是切换式的。每条静音命令都会开启或关闭声音，无论你选择的是静音还是取消静音。
- 音量控制仅支持步进调节。无法设置绝对音量级别。
- 设置完成后无法更改红外发射器。要使用其他发射器，请从集成中移除该电视，然后重新添加。

## 故障排除

<details>
<summary>电视不响应命令</summary>

### 症状：电视不响应命令

你从 Home Assistant 发送了命令，但电视没有反应。

#### 描述

红外信号可能没有到达电视。红外通信依赖于发射器和接收器之间清晰无遮挡的视线。

#### 解决方法

确保红外发射器对准电视的接收窗口，并且两者之间没有任何物体阻挡。更多步骤，请参阅红外文档的[故障排除部分](/home-assistant/connectivity/infrared/#the-device-does-not-respond-to-commands)。

</details>

<details>
<summary>电视在本应关闭时开启</summary>

### 症状：电视本应关闭却打开了

你从 Home Assistant 关闭电视，但电视反而打开了。

#### 描述

打开和关闭电视发送的是同一个电源命令，因此该命令会将电视切换到与其当前状态相反的状态。如果 Home Assistant 中的状态与电视不匹配，例如有人用遥控器关闭了电视，那么关闭命令会再次打开电视。

#### 解决方法

为避免在自动化中出现这种情况，请仅在你知道电视当前状态时才发送电源命令。你也可以尝试发送其他能打开电视的命令。例如，在许多型号上，当电视处于关闭状态时，播放命令也能打开电视，而不会有将其关闭的风险。

</details>

### 报告问题

如果你需要报告问题，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，然后重新加载集成。重现问题，禁用调试日志，并将自动下载的调试日志附加到你的报告中。

## 移除集成

此集成遵循标准的集成移除流程。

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

---
title: Marantz Infrared
ha_release: 2026.6
ha_domain: marantz_infrared
ha_integration_type: device
ha_category:
  - Speakers & audio
ha_iot_class: Assumed State
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@balloob'
ha_platforms:
  - button
  - media_player
  - switch
description: 通过红外发射器控制 Marantz 功放的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Marantz Infrared

**Marantz Infrared** 集成允许您使用之前在 Home Assistant 中配置的任意红外发射器来控制 Marantz 功放。

由于该集成通过红外通信，它以单向、即发即忘的方式工作：命令会发送到功放，但没有反馈通道来确认当前状态。因此该集成使用假定状态。

## 前提条件

此集成需要一个已在 Home Assistant 中设置完成、并提供 [红外](/home-assistant/integrations/infrared/) 实体 的红外遥控适配器（代理）。有关可以使用的遥控适配器，请参阅 [红外遥控适配器](/home-assistant/connectivity/infrared/#infrared-remote-adapters)。

例如，您可以使用一个 ESPHome 设备，将其红外 LED 对准您的 Marantz 功放。

## 配置

要将 Marantz Infrared device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=marantz_infrared)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=marantz_infrared) 按钮。

- 搜索 **Marantz Infrared** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Model`**：要控制的 Marantz 型号。目前仅支持 **PM6006**。
- **`Infrared transmitter`**：用于发送命令的红外发射器实体。这必须是由硬件集成（如 ESPHome）提供的、且已设置好红外发射器的实体。

## 支持的设备

该集成目前支持 **Marantz PM6006** 合并式功放。其他 Marantz 功放共享大部分红外命令集，但每个型号都有自己的特殊之处（例如，存在哪些输入、哪些功能以独立代码而非切换键的形式存在，以及数字输入需要哪些专有的“Pre-Code”38 kHz 原始时序）。添加更多型号是一项社区工作——如果您拥有其他 Marantz 功放并希望获得支持，请[在 infrared-protocols 仓库中提交 issue](https://github.com/home-assistant-libs/infrared-protocols/issues)，并附上从您的遥控器捕获的红外信号。

## 支持的功能

### 实体

**Marantz Infrared** 集成提供以下实体。

#### 按钮

按钮实体是为不属于媒体播放器的功放功能而创建的。每个按钮在按下时会发送相应的红外命令。

- **Speaker A/B** — 在 A 和 B 扬声器输出之间切换。
- **Source direct** — 切换 source-direct 模式。
- **Loudness** — 切换响度补偿。

#### 媒体播放器

- **Marantz Amplifier PM6006**
  - **描述**：代表该功放，并允许您通过红外命令控制它。
  - **支持的功能**：打开、关闭、音量增大、音量减小、静音和音源选择。
  - **音源**：CD、Coax、Network、Optical、Phono、Recorder、Tuner。

## 已知限制

- 该集成使用假定状态，这意味着 Home Assistant 无法读取功放的实际状态（例如，它是开启还是关闭、当前音量是多少，或哪个音源处于活动状态）。
- 打开和关闭功放发送的是同一个红外电源切换命令，这是红外遥控器的标准做法。
- 音量控制仅支持步进调节；无法设置绝对音量级别。
- **Optical** 音源是一个单一的切换键，可在功放的两个光纤输入（Optical 1 / Optical 2）之间循环切换。功放没有为每个输入提供独立的红外代码，因此集成无法确定性地选择特定的光纤输入——按下 **Optical** 会切换到功放记忆中最后使用的那个光纤输入，再次按下则切换到另一个。

## 移除集成

该集成遵循标准的集成移除流程。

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

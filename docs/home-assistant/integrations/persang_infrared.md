---
title: Persang Infrared
ha_release: 2026.10
ha_domain: persang_infrared
ha_integration_type: device
ha_category:
  - Speakers & audio
ha_iot_class: Assumed State
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@Dr-Blank'
ha_platforms:
  - button
  - media_player
description: 通过红外发射器控制 Persang 扬声器的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Persang Infrared

**Persang Infrared** 集成 集成允许您使用之前在 Home Assistant 中配置的任意红外发射器来控制 Persang 蓝牙扬声器。

由于该集成通过红外通信，它以单向、即发即忘的方式工作：命令会发送到扬声器，但没有反馈通道来确认当前状态。因此该集成使用假定状态，并在重启后恢复它最后发送的状态。

## 前提条件

此集成需要一个已在 Home Assistant 中设置完成、并提供 [红外](/home-assistant/integrations/infrared/) 实体 的红外遥控适配器（代理）。有关可以使用的遥控适配器，请参阅 [红外遥控适配器](/home-assistant/connectivity/infrared/#infrared-remote-adapters)。

例如，您可以使用一个 ESPHome 设备，将其红外 LED 对准您的扬声器。

## 配置

要将 Persang Infrared device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=persang_infrared)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=persang_infrared) 按钮。

- 搜索 **Persang Infrared** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Infrared transmitter`**：用于发送命令的红外发射器实体。这必须是由硬件集成（如 ESPHome）提供的实体，且该硬件集成已配置了红外发射器。

## 支持的设备

这些红外命令是从随 Persang Octane 9 扬声器附带的遥控器上采集的。Persang 将同一款遥控器作为多种扬声器的备件出售，因此其他 Persang 型号很可能响应相同的命令，但目前仅验证了 Octane 9。

如果您的扬声器没有响应，或者您希望支持其他 Persang 遥控器，请[在 infrared-protocols 仓库中提交 issue](https://github.com/home-assistant-libs/infrared-protocols/issues)，并附上从您的遥控器采集的红外信号。

## 支持的功能

**Persang Infrared** 集成提供以下实体。

### 媒体播放器

- **Persang speaker**
  - **描述**：代表该扬声器，并允许您通过红外控制它。
  - **支持的功能**：打开、关闭、音量增大、音量减小、静音、播放、暂停、下一曲和上一曲。

### 按钮

媒体播放器实体未涵盖的其余遥控器按钮以按钮实体的形式提供：

- **Mode**：循环切换扬声器的播放模式。
- **Equalizer**：循环切换扬声器的均衡器预设。
- **Scan**：开始扫描当前音源。
- **Repeat**：循环切换重复模式。
- **Number 0** 到 **Number 9**：发送对应的数字键，扬声器用它来选择曲目。

## 已知限制

- 该集成使用假定状态，这意味着 Home Assistant 无法读取扬声器的实际状态（例如，它是开还是关，或者当前音量是多少）。
- 物理遥控器上的按键操作不会被跟踪。该集成只通过红外发射器发送命令，因此直接使用遥控器会使实体显示 Home Assistant 最后设置的状态。
- 打开和关闭扬声器发送的是同一个红外电源切换命令，这是红外遥控器的常见做法。播放和暂停、静音和取消静音也是如此。命令总是会被发送，因此如果扬声器和 Home Assistant 的状态不一致，发送相反的命令可以让它们重新同步。
- 音量控制仅支持步进调节；无法设置绝对音量。
- 重启后不会恢复静音状态。
- 不提供音源选择功能，因为遥控器上没有专门的音源按钮。
- 模式、均衡器和重复按钮是在可用设置之间循环切换，因此 Home Assistant 无法选择特定的设置，也无法判断当前激活的是哪一个。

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

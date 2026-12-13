---
title: Russound RIO
ha_release: 0.49
ha_domain: russound_rio
ha_integration_type: hub
ha_category:
  - Speakers & audio
ha_iot_class: Local Push
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@noahhusby'
ha_platforms:
  - diagnostics
  - media_player
  - number
  - select
  - switch
description: 将 Russound RIO 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Russound RIO

**Russound RIO** 集成 集成允许您控制使用 RIO 协议的 Russound 设备。

该平台会自动发现所有已启用的区域（zone）和音源。每个区域都会作为一个媒体播放器设备添加，已启用的音源作为输入源提供。如果所选音源报告媒体信息，则支持显示媒体信息。该集成允许您在 Home Assistant 仪表盘中浏览预设、控制所有区域的音量以及播放电台。

## 支持的设备

此集成允许您连接以下控制器：

- Russound SMZ8
- Russound SMZ16-PRE
- Russound MBX-PRE
- Russound MBX-AMP
- Russound ACA-E5
- Russound MCA-C3
- Russound MCA-C5
- Russound MCA-66
- Russound MCA-88
- Rusosund MCA-88x
- Russound XSource
- Russound XZone4
- Russound XZone70V
- Russound XStream-X5

## 配置

要将 Russound RIO hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=russound_rio)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=russound_rio) 按钮。

- 搜索 **Russound RIO** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：您设备的 IP 地址可以通过在 [Russound 应用](https://www.russound.com/russound-app)中导航到该设备并选择 `Settings` 来找到。如果您使用的是第三方 RS232 转 IP 适配器，请参阅用户手册以了解如何查找 IP 地址。
- **`Port`**：您设备的端口。除 XZone4 使用端口 9621-9624 外，所有设备的端口均为 `9621`。如果使用 RS232 转 IP 适配器，端口可能有所不同。
- **`Path`**：如果通过 USB 转串口适配器连接，则为设备的路径。Home Assistant 会自动找到可用设备并列出供选择。
- **`Baud Rate`**：串行总线的速率。Russound RIO 的默认值为 `19200`。可用速率为 `19200`、`38400`、`57600`、`115200`，具体取决于您控制器的配置。

## 选项

要为 Russound RIO 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 Russound RIO 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此设备的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/device-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

- **`Zone source exclusion`**：启用后，Home Assistant 会从某个区域的音源列表中隐藏该区域已禁用的音源。

## 数据更新

Russound RIO 设备会直接向 Home Assistant 推送数据，从而实现设备状态变化、媒体信息和播放状态的即时更新。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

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

## 可用的配置实体

该集成提供了一些用于配置设备设置的实体。支持以下实体：

- 低音和高音
- 平衡
- 响度
- 开机音量
- 派对模式

## 播放媒体

Russound RIO 支持使用 `media_player.play_media` 动作调用 AM/FM 和 Sirius XM 预设。

### 示例：

Russound RIO 可以调用设备上为给定音源保存的任何预设。预设 ID 可以在 1-36 之间。某些设备可能会以每组六个预设的形式显示预设。预设 ID 可以通过组合当前组和预设来计算。以下是一个使用组 1、预设 1 的动作示例：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.russound_deck
data:
  media_content_type: "preset"
  media_content_id: "1"
```

以下是一个使用组 2、预设 1 的动作示例：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.russound_deck
data:
  media_content_type: "preset"
  media_content_id: "7"
```

该动作只会影响区域当前的音源。如果您想在特定音源上调用预设，可以使用 `source_id,preset_id` 格式。例如，如果您想使用音源 1 调用组 2、预设 2：
```yaml
action: media_player.play_media
target:
  entity_id: media_player.russound_deck
data:
  media_content_type: "preset"
  media_content_id: "1,8"
```

## 浏览媒体

Russound RIO 集成允许您从仪表盘浏览已保存的预设。

## 故障排除

### 获取当前状态有延迟

一些较旧的 Russound 设备在向 Home Assistant 发布新状态之前会有轻微延迟。
可以通过将设备更新到最新固件来解决此问题。

### 某个区域缺少一些音源

Russound 设备支持区域音源排除功能，该功能会从特定区域的音源列表中移除已禁用的音源。在某些 Russound 设备上，此信息报告不正确，可能导致 Home Assistant 中缺少音源。要显示所有音源，请在集成选项中关闭 **Zone source exclusion**。

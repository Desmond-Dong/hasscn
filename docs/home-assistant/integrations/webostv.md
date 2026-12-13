---
title: LG webOS TV
ha_release: 0.18
ha_domain: webostv
ha_integration_type: device
ha_category:
  - TV & streaming
ha_iot_class: Local Push
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@thecode'
ha_platforms:
  - diagnostics
  - media_player
  - notify
  - switch
description: 有关如何在 Home Assistant 中集成 LG webOS 电视的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**LG webOS TV** 集成 集成允许您控制 [LG](https://www.lg.com/) webOS 电视。

目前 Home Assistant 支持以下设备类型：

- [媒体播放器](/home-assistant/integrations/media_player/)
- [通知](/home-assistant/integrations/notify/)
- [开关](/home-assistant/integrations/switch/)

首先，请在电视的 *网络* 设置中启用 *LG Connect Apps* 功能。

## 配置

要将 LG webOS TV device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=webostv)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=webostv) 按钮。

- 搜索 **LG webOS TV** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：电视的主机名或 IP 地址。您可以在路由器中找到它。

## 配置选项

该集成提供以下配置选项：

- **`Sources`**：可以选择哪些信号源可供媒体播放器使用。当电视开机后，点击 集成 卡片中的 **CONFIGURE** 按钮，并选择要启用的信号源。如果您未选择任何信号源，媒体播放器将提供电视的所有信号源。

## 支持的设备

运行 webOS 2.0 及以上版本的 LG webOS TV 设备。

## 支持的功能

**LG webOS TV** 集成提供以下实体。

### 媒体播放器

- **TV media player**
  - **描述**：控制您的电视。使用它可以关闭电视、调节音量、切换信号源或频道，以及控制播放。
  - **备注**：此实体使用您电视的名称。

### 开关

- **Screen**（默认禁用）
  - **描述**：在电视保持运行的情况下关闭电视屏幕，这样您可以继续收听声音。重新打开该开关即可再次显示画面。您必须先[启用此实体](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)才能使用它。
  - **备注**：当电视关闭时，此实体不可用，即使电视媒体播放器仍然可用（例如，因为您使用了 [**TV turn on requested**](/home-assistant/triggers/webostv.turn_on/) 触发器）。并非所有电视都支持打开或关闭屏幕。如果您的电视不支持，第一次使用该开关时会看到错误，此后该实体将变为不可用。

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/)以查看来自其他集成的触发器。

### 从 Home Assistant 打开电视

要从 Home Assistant 打开电视，您需要使用 [TV turn on requested](/home-assistant/triggers/webostv.turn_on/) 触发器创建一个自动化。如果没有此自动化，电视在关闭时会显示为不可用。

如果您想使用自动化来打开 LG webOS 电视，请安装一个 集成，例如 [HDMI-CEC](/home-assistant/integrations/hdmi_cec/) 或 [Wake-on-LAN](/home-assistant/integrations/wake_on_lan/)。它们提供了可以为电视开机的动作。

对于 webOS 3.0 及更高版本，常见的设置是使用 Wake-on-LAN。为此，您的电视应通过以太网而非无线方式连接到网络，并且您应在电视网络设置中启用 **LG Connect Apps**，或在旧型号的常规设置中启用 **Mobile App**。确切的设置名称可能因型号和 webOS 版本而异。

:::important
这通常仅在电视连接到同一网络时才有效。将 Wake-on-LAN 数据包路由到不同的子网需要在路由器上进行特殊配置，或者可能无法实现。
:::

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 通知

`notify` 平台允许您向 LG webOS 电视发送通知。每台电视都有自己的动作，以电视命名，例如 `notify.livingroom_tv`。动作名称决定哪台电视接收通知，因此您无需指定实体。您可以通过提供替代图标图片的路径来覆盖单个通知的图标。

此通知动作接受以下选项：

- `message`：要在电视上显示的消息。
- `icon`：随通知一起显示的可选图标。在 YAML 中，将其传入嵌套的 `data:` 块中，如下例所示。

```yaml
automation:
  - alias: "Front door motion"
    triggers:
      - trigger: state
        entity_id: binary_sensor.front_door_motion
        to: "on"
    actions:
      - action: notify.livingroom_tv
        data:
          message: "Movement detected: Front Door"
          data:
            icon: "/home/homeassistant/images/doorbell.png"
```

:::important
图标必须是 Home Assistant 可以访问的本地文件，而不是网络 URL。图标不需要电视可以访问。集成会将图标编码在通知消息中发送给电视。
:::

## 数据更新

LG webOS TV 设备会自动向 Home Assistant 推送数据。

## 通过自动化切换信号源

假设您希望 LG 电视在开机时自动切换到特定信号源。下面是一个简单的自动化示例，它在电视开机后启动 `YouTube`。
它利用 [媒体播放器](/home-assistant/integrations/media_player/) 集成的 `select_source` 动作来启动安装在 LG 电视上的特定应用。

要查找电视可用的信号源

1. 前往 [![Open **Settings** > **Tools** > **States** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_states.svg)](https://my.home-assistant.io/redirect/tools_states/)。
2. 找到您电视的 media_player 实体。
3. 查找包含所有可用信号源的 `source_list` 属性。

:::tip
信号源列表示例：`source_list: ARD Mediathek, Apps, HDMI 1, Home Dashboard, JBL Bar 1300, Media Player, Netflix, Prime Video, Public Value, Spotify - Music and Podcasts, Timer, Web Browser, YouTube, ZDFmediathek`
:::

自动化可以完全通过 Home Assistant 用户界面创建。在设置时，您只需在动作配置中手动输入信号源名称（例如 "YouTube"）。以下是生成的 YAML 代码：

```yml
alias: Switch TV source to YouTube by Default
description: 'Regardless if started from TV remote or via wake-on-lan, the TV will switch to YouTube right after it is on'
triggers:
  - device_id: <TV DEVICE ID>
    domain: media_player
    entity_id: <TV MEDIA PLAYER ENTITY ID>
    type: turned_on
    trigger: device
conditions: []
actions:
  - action: media_player.select_source
    metadata: {}
    data:
      source: YouTube
    target:
      device_id: <TV DEVICE ID>
mode: single
```

## 通过 play_media 动作切换频道

`play_media` 动作可以在脚本中使用，以切换到指定的电视频道。它会根据 `media_content_id` 参数选择最匹配的频道：

 1. 频道号 *（例如 '1' 或 '6'）*
 2. 确切的频道名称 *（例如 'France 2' 或 'CNN'）*
 3. 频道名称中的子字符串 *（例如 'BFM TV' 中的 'BFM'）*

```yaml
# Example action entry in script to switch to channel number 1
action: media_player.play_media
target:
  entity_id: media_player.lg_webos_tv
data:
  media_content_id: 1
  media_content_type: "channel"

# Example action entry in script to switch to channel including 'TF1' in its name
action: media_player.play_media
target:
  entity_id: media_player.lg_webos_tv
data:
  media_content_id: "TF1"
  media_content_type: "channel"
```

## 下一个/上一个按钮

下一个和上一个按钮的行为因当前活动的信号源而异：

- 如果信号源为 'LiveTV'（电视）：下一个/上一个按钮用作频道上/下切换
- 否则：下一个/上一个按钮用作下一个/上一个曲目

## 故障排除

### 设备未被自动检测到

此集成使用 [SSDP](/home-assistant/integrations/ssdp) 集成，必须启用它才能进行设备发现。

### [WakeOnLan](/home-assistant/integrations/wake_on_lan/) 不起作用

在较新型号（2025 年及以后）上，可能需要在电视设置中启用 WakeOnLan，路径为 **Settings** > **Support** > **IP control settings** > **Wake on LAN**。
对于其他型号（2017 年及以后），相同的设置位于 **Settings** > **General** > **Mobile TV On** > **Turn On Via WiFi**，请参阅[这些说明](https://support.quanticapps.com/hc/en-us/articles/115005985729-How-to-turn-on-my-LG-Smart-TV-using-the-App-WebOS-)。

### 尝试添加电视时配对失败

请确保在电视的 *网络* 设置中启用 *LG Connect Apps* 功能。

## 已知限制

- 如果 Home Assistant 和您的电视不在同一网络中，您需要创建一条防火墙规则，允许使用 TCP 协议通过 3000 和 3001 端口从 Home Assistant 连接到您的电视。
- 大多数较新的电视固件不允许向 `notify` 命令传递 `icon` 参数，电视将忽略图标，仅显示消息。
- 在某些电视固件版本上，向 `notify` 命令传递 `icon` 参数可能会导致通知无法显示。

## 移除集成

此集成遵循标准的集成移除流程。无需额外的步骤。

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

---
title: Qbus
ha_release: 2025.2
ha_domain: qbus
ha_integration_type: hub
ha_category:
  - Building automation
ha_iot_class: Local Push
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@Qbus-iot'
  - '@thomasddn'
ha_platforms:
  - binary_sensor
  - climate
  - cover
  - light
  - scene
  - select
  - sensor
  - switch
description: 将您的 Qbus 安装集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Qbus

**Qbus** 集成 允许您将 [Qbus Control](https://www.qbus.be) 集成到 Home Assistant 中。**Qbus** 是一家比利时的家庭自动化系统制造商。

## 前提条件

此集成通过 MQTT 服务器与 **Qbus** 控制器通信。

控制器无法直接与 MQTT 通信。因此，在启用此集成之前，您需要先安装 Qbus 网关。Qbus 网关是一个可在所有 Linux 平台上运行的软件工具，可以通过运行脚本或 Docker 容器来安装。有关详细说明，请参阅 [Qbus MQTT Gateway 文档](https://github.com/Qbus-iot/qbus-mqttgw)。

Qbus 网关通过搜索您的本地网络来查找您的控制器。为此，网关必须与控制器位于同一子网中。如果网关位于不同的子网，则无法发现控制器。

有关将 Home Assistant 与 **Qbus** 控制器一起设置的信息，请参阅 [Qbus 文档](https://iot.qbus.be/)。该文档目前仅提供荷兰语版本，但未来计划提供翻译。

一旦 Qbus 控制器连接到 MQTT 服务器，您需要在 Home Assistant 中设置一个 MQTT 客户端，以实现 Home Assistant 与您的 **Qbus** 系统之间的通信。此客户端应连接到与您的 Qbus 控制器相同的 MQTT 服务器。有关详细说明，请参阅 [MQTT 集成文档](/home-assistant/integrations/mqtt/)。

## 配置

要将 Qbus hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=qbus)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=qbus) 按钮。

- 搜索 **Qbus** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 支持的设备

目前 Home Assistant 支持以下 **Qbus** 产品：

- **CTD01E 至 CTD03E（CTD 3.0）**：主控制器（黄色）。
- **CTD10 至 CTDMax（CTD 3.5）**：主控制器（黑色）。

## 可用实体

- **二进制传感器（binary sensor）**：显示气象站的数据和控制器信息。
- **气候（climate）**：通过设置温度和选择预设来管理恒温器。
- **窗帘（cover）**：操作窗帘，支持打开、关闭、停止、位置调节和倾斜等动作——具体取决于您的设置。
  - 百叶在倾斜位置 `0` 和 `100` 时关闭，在 `50` 时打开。[切换窗帘倾斜](/home-assistant/actions/cover.toggle_cover_tilt/)可从两个关闭位置打开百叶。[关闭窗帘倾斜](/home-assistant/actions/cover.close_cover_tilt/)会将其移动到 `0`。
- **灯光（light）**：控制调光灯和多色灯，支持开/关功能和亮度调节。多色灯还支持更改颜色和应用效果。
- **场景（scene）**：激活预定义的场景。
- **选择（select）**：选择步进值。
- **传感器（sensor）**：显示来自仪表、湿度传感器、恒温器、通风设备和气象站等设备的传感器数值。
- **开关（switch）**：切换开/关输出。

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

## 数据更新

来自 **Qbus** 实体的所有数据都通过 MQTT 推送到 Home Assistant。

## 示例

### 激活 Qbus 场景的自动化

当您打开电视时，此自动化将激活 **Watching TV** Qbus 场景。

将 `media_player.my_tv` 替换为您的电视实体，将 `scene.ctd_000001_watching_tv` 替换为您的 Qbus 场景实体。

```yaml
alias: Activate TV scene when turning on TV
description: ""
mode: single
triggers:
  - entity_id:
      - media_player.my_tv
    from: "off"
    to: "on"
    trigger: state
conditions: []
actions:
  - target:
      entity_id: scene.ctd_000001_watching_tv
    metadata: {}
    alias: Activate TV scene
    action: scene.turn_on
    data: {}
```

### Qbus 场景触发媒体播放器

自动化也可以由 Qbus 场景触发。以下自动化将在客厅的媒体播放器上播放 **Home Assistant Homies** 播放列表。

还添加了一个额外的条件，以确保在 Home Assistant 重启或集成重新加载时不会触发该自动化。

将 `scene.ctd_111111_play_music` 替换为您的 Qbus 场景实体 ID，将 `media_player.living_room` 替换为您的媒体播放器实体 ID，并根据需要填写 `data` 元素。

```yaml
alias: Play music in living room
description: ""
mode: single
triggers:
  - trigger: state
    entity_id:
      - scene.ctd_111111_play_music
    from: null
    to: null
conditions:
  - condition: template
    value_template: >-
      {{ trigger.from_state is not none and trigger.from_state.state not in
      ['unavailable', 'unknown'] and trigger.to_state is not none and
      trigger.to_state.state not in ['unavailable', 'unknown'] }}
actions:
  - action: media_player.play_media
    alias: Play media
    target:
      entity_id: media_player.living_room
    data:
      enqueue: replace
      media_content_id: Home Assistant Homies
      media_content_type: playlist
```

## 已知限制

此集成不提供更新设备固件的方法。这只能通过配置软件 System Manager 来完成。

## 故障排除

### 无法设置设备

#### 症状：“未发现任何设备”

在尝试设置集成时，未发现任何设备。

##### 描述

这意味着集成未从网关接收到有效的配置。

##### 解决方法

要解决此问题，请尝试以下步骤：

1. 确保您的控制器在线，且未连接到 System Manager。
2. 确保您有一个正在运行的 MQTT 代理（broker）。
3. 确保网关软件已启动并正在运行，且已连接到代理。
4. 确保网关与您的控制器位于同一子网中。如果不是，则无法发现控制器。
5. 确保您有一个已连接到代理的 MQTT 客户端集成。

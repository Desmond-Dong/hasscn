---
title: LG TV via Serial
ha_release: 2026.6
ha_domain: lg_tv_rs232
ha_integration_type: device
ha_category:
  - TV & streaming
ha_iot_class: Local Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@balloob'
ha_platforms:
  - media_player
description: 有关如何通过 RS-232 串口将 LG 电视集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# LG TV via Serial

**LG TV via Serial** 集成让您可以通过连接 LG 电视的 RS-232 串口来控制它。由于 Home Assistant 直接与电视通信，控制是本地化且快速的，即使电视没有智能功能或网络连接也能正常工作。

通过 RS-232 控制电视比使用电视的网络或红外接口更可靠、响应更迅速，而且即使电视处于待机状态也能工作。它还允许您控制没有智能功能或网络连接的电视。

## 支持的设备

以下设备已通过该集成测试：

- LG OLED55B7A

一般来说，带有 RS-232C 控制端口（DE-9 接口，或某些机型上的 3.5&nbsp;mm 维修接口）的 LG 电视和商用显示器均受支持。

大约从 2008 年起销售的大多数 LG 电视，以及 LG 商用标牌显示器，都带有此端口。系统同时支持现代（`xb`）和旧版（`kb`）输入选择命令，因此较旧的机型也能使用。

## 不支持的设备

- 没有物理 RS-232C 端口的 LG 电视。2018 年起，许多入门级电视取消了串口。对于这些电视，请改用 [LG webOS Smart TV](/home-assistant/integrations/webostv/) 集成。

## 前提条件

此集成需要与您的设备进行串行连接。您可以将设备连接到运行 Home Assistant 的系统上的串行端口，也可以通过 [ESPHome](/home-assistant/integrations/esphome/) 串行代理在网络中访问该设备。更多详情，请参阅[设置串行连接](/home-assistant/connectivity/serial/#setting-up-a-serial-connection-in-home-assistant)。

- LG 电视需要使用零调制解调器（交叉）电缆：TX 和 RX 线必须互换。
- 电视上必须启用 **RS-232C Control**。在许多 LG 机型上，此选项位于隐藏的服务（`InStart`）菜单中。请查阅您电视的文档。

## 配置

要将 LG TV via Serial device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=lg_tv_rs232)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=lg_tv_rs232) 按钮。

- 搜索 **LG TV via Serial** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Port`**：电视连接的串口。从 Home Assistant 发现的端口列表中选择，其中包括您的串口代理共享的端口。对于其他系统上的端口，请选择 **Enter manually** 并输入其 URL，例如 `socket://192.168.1.100:2000`。
- **`Set ID`**：电视上配置的设置 ID（1-99）。对于单台电视，保持默认值 `1` 即可。当多台电视以菊花链方式连接在同一 RS-232 总线上时，请为每台电视分配唯一的 ID，并为每台电视添加单独的条目。

## 支持的功能

该集成为电视添加一个媒体播放器 实体。

### 媒体播放器

对于支持的电视，您可以使用 Home Assistant：

- 打开和关闭电视。
- 更改音量，以及增大或减小音量。
- 静音和取消静音。
- 选择输入源。

## 数据更新

LG 电视不会通过 RS-232 主动报告变化，因此 Home Assistant 每 5 秒 轮询一次电视的电源状态、输入源、音量和静音状态。使用电视自带遥控器所做的更改会在下一次轮询时被获取。

当电视处于待机状态时，它只响应电源查询。其他属性（如音量和输入源）会在电视开机后填充。

## 自动化示例

该集成的真正强大之处在于将电视与您家中的其他设备联动起来。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 当所有人离开家时关闭电视

```yaml
automation:
  - alias: "Turn off the living room TV when away"
    triggers:
      - trigger: state
        entity_id: zone.home
        to: "0"
    actions:
      - action: media_player.turn_off
        target:
          entity_id: media_player.lg_tv
```

### 在电影之夜开始时切换到 HDMI 输入

```yaml
automation:
  - alias: "Movie night switches the TV to HDMI 1"
    triggers:
      - trigger: state
        entity_id: input_boolean.movie_night
        to: "on"
    actions:
      - action: media_player.turn_on
        target:
          entity_id: media_player.lg_tv
      - action: media_player.select_source
        target:
          entity_id: media_player.lg_tv
        data:
          source: "HDMI 1"
```

## 已知限制

- 许多 LG 电视在待机状态下会忽略通过 RS-232 发送的开机命令。如果无法打开电视，您可能需要禁用某种节能模式。
- 不同 LG 机型支持 RS-232 命令集的不同子集，因此某些输入源可能无法在每台电视上选择。
- 如果电视配置为将音频输出到外部设备（如光纤或 HDMI ARC）而不是电视扬声器，则媒体播放器不会显示音量控制。

## 故障排除

### 无法设置设备

#### 症状："Failed to connect"

在尝试设置集成时，表单显示"Failed to connect"消息。

#### 描述

Home Assistant 无法通过串口与电视通信。

#### 解决方法

要解决此问题，请尝试以下步骤：

1. 确保电视已通电。首次连接时电视必须处于开机状态。
2. 确保在电视的服务菜单中启用了 **RS-232C Control**。
3. 确认电缆是零调制解调器（交叉）电缆，并且已完全插紧。LG 的 RS-232 接口是内凹的，因此要将插头推入直到发出咔哒声。
4. 确认选择了正确的串口，并且没有其他软件正在使用它。
5. 如果您使用多台菊花链连接的电视，请确认设置 ID 与电视上配置的 ID 一致。

### 电视变为不可用

如果串口连接丢失，实体会变为不可用，Home Assistant 会自动重新连接。请检查电缆，对于网络串口代理，请检查 Home Assistant 与代理之间的网络连接。

## 移除集成

此集成遵循标准的集成移除流程，无需执行额外步骤。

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

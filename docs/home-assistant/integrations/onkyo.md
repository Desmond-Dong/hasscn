---
title: Onkyo
ha_domain: onkyo
ha_release: 0.17
ha_integration_type: device
ha_category:
  - Speakers & audio
ha_iot_class: Local Push
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@arturpragacz'
  - '@eclair4151'
ha_platforms:
  - diagnostics
  - media_player
  - switch
description: 将 Onkyo 和部分 Pioneer 功放集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Onkyo** 集成 集成允许您使用 Home Assistant 控制 [Onkyo](https://www.onkyo.com) 和 [Integra](http://www.integrahometheater.com)（2011 年及以后）以及 [Pioneer](https://www.pioneerelectronics.com)（2016 年及以后）的功放。
请注意，您需要启用“Network Standby”（网络待机），此集成才能与您的硬件配合使用。

## 配置

要将 Onkyo device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=onkyo)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=onkyo) 按钮。

- 搜索 **Onkyo** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：设备的主机名或 IP 地址，例如：`192.168.1.2`。
- **`Volume Resolution`**：功放从最低音量到最高音量所需的步数。可选值为 50、80、100、200。对于较旧的 Onkyo 功放，通常为 80；较新的 Onkyo 功放使用 200。
- **`Input sources`**：功放支持的输入源列表。
- **`Listening modes`**：功放支持的聆听模式列表。

上述设置也可以在之后进行调整。要更改 **Host** 或 **Volume Resolution**，请在该集成条目上选择三个点 [mdi:dots-vertical] 菜单，然后选择 **Reconfigure**（重新配置）。

## 选项

要为 Onkyo 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 Onkyo 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此设备的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/device-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

- **`Max Volume`**：以百分比表示的最大音量限制。功放的最大音量通常过大。设置此项后，Home Assistant 的 100% 音量将对应功放上的此设置值，也就是说，如果您将其设置为 50%，当您在 Home Assistant 中将音量设置为 100% 时，功放将被设置为其最大音量的 50%。
- **`Input sources`**：输入源与其名称的映射。
- **`Listening modes`**：聆听模式与其名称的映射。

## 支持的功能

### 区域（Zone）

如果您的功放具有第二个或第三个区域（zone），它们将作为额外的媒体播放器显示，其功能与主区域类似。

### 声道静音开关

如果您的功放支持声道静音，该集成会为每个扬声器声道创建一个开关。打开开关会使该声道静音，关闭开关则取消静音。这使您可以独立于主音量单独静音各个声道。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 示例

### 播放电台预设

您可以在脚本中使用 `media_player.play_media` 动作，通过预设编号播放电台。这不适用于 NET 电台。

```yaml
# Example play_media script
script:
  radio1:
    alias: "Radio 1"
    sequence:
      - action: media_player.turn_on
        target:
          entity_id: media_player.onkyo
      - action: media_player.play_media
        target:
          entity_id: media_player.onkyo
        data:
          media_content_type: "radio"
          media_content_id: "1"
```

## 支持的设备

从 2011 年的型号开始支持 Onkyo 和 Integra 的网络功放。从 2016 年的型号开始支持 Pioneer 的网络功放。

## 故障排除

<details>
<summary>接收器反复断开连接</summary>

### 症状：功放反复与 Home Assistant 断开连接

日志中可能会显示来自 `aioonkyo.receiver` 的 `Disconnect detected` 和 `IncompleteReadError`。

#### 描述

某些功放（包括 TX-RZ30）每个主机只允许一个 eISCP 连接。
当 Home Assistant 主机上的另一个程序打开与功放的连接时，功放可能会关闭该集成已有的连接。
网络中其他计算机上的程序不受影响，可以同时保持连接。

#### 解决方法

1. 检查 Home Assistant 主机上是否有其他程序通过 TCP 端口 `60128` 连接到功放。这些可能包括自定义集成、`shell_command` 或 `command_line` 脚本，以及使用主机网络的应用或容器。
2. 停止或禁用这些额外的连接，并使用 Onkyo 集成来控制功放。
3. 检查功放是否保持连接，断开连接的警告是否停止。如果问题仍然存在，请检查功放的网络连接并重新上电。

</details>

### 未创建实体

重新启动您的功放（重新上电）。

## 移除集成

此集成遵循标准的集成移除流程，无需额外的步骤。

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

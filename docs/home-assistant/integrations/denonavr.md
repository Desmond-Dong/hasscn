---
title: Denon AVR Network Receivers
ha_release: 0.7.2
ha_domain: denonavr
ha_integration_type: device
ha_category:
  - Speakers & audio
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@ol-iver'
  - '@starkillerOG'
ha_platforms:
  - diagnostics
  - media_player
description: 将 Denon AVR 网络接收机集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Denon AVR Network Receivers

**Denon AVR 网络接收机**集成允许您从 Home Assistant 控制 [Denon 网络接收机](https://www.denon.com/category/heos)。您的设备可能也受 [Denon] 平台支持。

已知支持的设备：

- Denon AVR-X1000
- Denon AVR-X1100W
- Denon AVR-X1200W
- Denon AVR-X1300W
- Denon AVR-X1400H
- Denon AVR-X1500H
- Denon AVR-X1600H
- Denon AVR-X1700H
- Denon AVR-X1800H
- Denon AVR-X2000
- Denon AVR-X2100W
- Denon AVR-X2200W
- Denon AVR-X2300W
- Denon AVR-X2400H
- Denon AVR-X2500H
- Denon AVR-X2600H
- Denon AVR-X2700H
- Denon AVR-X2800H
- Denon AVC-X2850H
- Denon AVR-X3000
- Denon AVR-X3200W
- Denon AVR-X3300W
- Denon AVR-X3400H
- Denon AVR-X3500H
- Denon AVR-X3600H
- Denon AVR-X3700H
- Denon AVR-X3800H
- Denon AVC-X3800H
- Denon AVR-X4100W
- Denon AVR-X4300H
- Denon AVR-X4400H
- Denon AVR-X4500H
- Denon AVR-X4700H
- Denon AVC-X4800H
- Denon AVR-X6500H
- Denon AVR-X6700H
- Denon AVR-X7200W
- Denon AVR-X8500H
- Denon AVR-1713
- Denon AVR-1912
- Denon AVR-2112CI
- Denon AVR-2312CI
- Denon AVR-3311CI
- Denon AVR-3312
- Denon AVR-3313CI
- Denon AVR-4810
- Denon AVR-E300
- Denon AVR-E400
- Denon AVR-S650H
- Denon AVC-S660H
- Denon AVR-S710W
- Denon AVR-S720W
- Denon AVR-S740H
- Denon AVR-S750H
- Denon AVR-S760H
- Denon AVR-S770H
- Denon AVR-S940H
- Denon AVR-S950H
- Denon AVR-S960H
- Denon AVR-S970H
- Denon DN-500AV
- Denon DRA-N5
- Denon DRA-800H
- Denon RCD-N8
- Denon RCD-N9
- Marantz AV 20
- Marantz AV7702
- Marantz AV7703
- Marantz AV7704
- Marantz AV8802A
- Marantz AV8805
- Marantz CINEMA 50
- Marantz CINEMA 60
- Marantz CINEMA 70s
- Marantz M-CR510
- Marantz M-CR511
- Marantz M-CR603
- Marantz M-CR610
- Marantz M-CR611
- Marantz SR5006
- Marantz SR5008
- Marantz SR5010
- Marantz SR5011
- Marantz SR5015
- Marantz SR6007 - SR6012
- Marantz SR7007
- Marantz SR7010
- Marantz SR7012
- Marantz SR8015
- Marantz NR1504
- Marantz NR1506
- Marantz NR1509
- Marantz NR1510
- Marantz NR1602
- Marantz NR1603
- Marantz NR1604
- Marantz NR1606
- Marantz NR1607
- Marantz NR1609
- Marantz NR1710
- Marantz NR1711
- 其他 Denon AVR 接收机（未经测试）
- Marantz 接收机（实验性）

如果您的型号不在列表中，请进行测试，如果一切正常，请点击本页面底部的**编辑**链接将其添加到列表中。

如果您使用 VLAN，Home Assistant 需要访问 AVR 上的以下端口：23、8080 和 60006（均为 TCP）。

:::warning
如果有其他设备（例如您的 URC 控制器）正在使用 Denon AVR 3808CI 的 IP 控制功能，它将无法工作！某些型号存在一个错误或安全问题，即只能有一个设备控制其 IP 功能。
:::

## 配置

要将 Denon AVR Network Receivers device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=denonavr)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=denonavr) 按钮。

- 搜索 **Denon AVR Network Receivers** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`host`**：设备的 IP 地址，例如 `192.168.1.32`。如果未设置，则使用自动发现。
- **`show_all_sources`**：如果为 True，即使源在接收机中被标记为已删除，所有源也会显示在源列表中。如果为 False，则不显示已删除的源。某些接收机存在一个错误，会在接口中将所有源标记为已删除。在这种情况下，此选项可能会有所帮助。
- **`zone2`**：指定是否应激活区域 2。区域将显示为额外的媒体播放器，其功能与设备的主区域（Main Zone）支持的功能相同。
- **`zone3`**：指定是否应激活区域 3。区域将显示为额外的媒体播放器，其功能与设备的主区域（Main Zone）支持的功能相同。某些接收机不支持第二个区域。
- **`update_audyssey`**：指定是否应更新 Audyssey 设置。对于某些接收机，这可能需要长达 10 秒的时间。
- **`use_telnet`**：指定是否应使用 telnet 连接来接收设备状态更新。使用 telnet 可为许多值提供实时更新（本地推送），但每台接收机仅限一个连接。如果启用此设置，则无法再通过 telnet 建立到您设备的其他连接。对于新安装的集成，此项将设置为 true，而对于现有安装则设置为 false，以避免兼容性问题。

几点说明：

- 控制带有内置 Web 服务器的 Denon AVR 接收机的另一种方法是使用 `denonavr` 平台的 HTTP 接口。
- `denonavr` 平台支持一些额外的功能，如专辑封面、自定义输入源名称和自动发现。
- Marantz 接收机的接口似乎非常相似。因此，如果您拥有一台，不妨试一试。
- 要使用 Home Assistant 远程开启 Marantz 接收机，必须在接收机设置中启用 Auto-Standby 功能。
- 声音模式：设置特定声音模式的命令与接收机报告的当前声音模式值（sound_mode_raw）不同。存在一个键值结构（sound_mode_dict），将原始声音模式与设置声音模式的可能命令之一进行匹配（例如 {'MUSIC':['PLII MUSIC']}。如果您收到“Not able to match sound mode”警告，请在 [denonavr 库](https://github.com/ol-iver/denonavr)上提交 issue，说明无法匹配的原始声音模式，以便将其添加到匹配字典中。您可以在 [![Open **Settings** > **Tools** > **States** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_states.svg)](https://my.home-assistant.io/redirect/tools_states/) 下找到当前的原始声音模式。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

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

[Denon]: /integrations/denon

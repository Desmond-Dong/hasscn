---
title: Total Connect
ha_release: 0.42
ha_domain: totalconnect
ha_integration_type: hub
ha_category:
  - Alarm systems
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@austinmroczek'
ha_platforms:
  - alarm_control_panel
  - binary_sensor
  - button
  - diagnostics
description: 将支持 Resideo Total Connect 2.0 的报警系统集成到 Home Assistant 中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Total Connect

**Total Connect** 集成 集成提供与支持 Resideo Total Connect 2.0 的报警系统的连接。

该集成允许基于报警系统状态创建自动化。例如：当报警系统布防时，打开室外灯。

该集成还可以对报警面板进行布防或撤防。例如：当我到家时，撤防报警面板。

## 支持的设备

此集成支持带有与 Total Connect 2.0 服务兼容的“通信模块”的报警面板。需要通过第三方报警监控公司拥有有效账户。面板可能以 Resideo、Honeywell、Ademco 或其他第三方报警公司的品牌销售。

已知可正常工作的设备型号包括：

- ProSeries（ProA7、ProA7Plus）
- Lyric（AIO、Gateway）
- Lynx Touch（L5100、L5200、L5210、L7000）
- Lynx Plus（L3000）
- VISTA（15P、20P、21iP）

## 不支持的设备

以下设备不受支持：

- 较旧的 Lynx 型号（非 Touch 或 Plus）
- 其他没有 Total Connect 兼容通信模块的面板

## 前提条件

登录 [Total Connect 网站](https://totalconnect2.com)并创建一个专门用于 Home Assistant 的“标准”Total Connect 用户账户。该账户不应拥有完整的管理员权限。

为该用户授予对您的位置的访问权限，并分配一个用户代码，通常是一个 4 位数字。

## 配置

要将 Total Connect hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=totalconnect)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=totalconnect) 按钮。

- 搜索 **Total Connect** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 配置选项

**Auto Bypass Low Battery（自动旁路低电量）：** 如果启用，当 TotalConnect 区域报告低电量时会立即被旁路。此选项很有用，因为区域往往在深夜报告低电量。此选项的缺点是，当报警系统布防时，被旁路的区域将不会被监控。

**Require Code（需要代码）：** 如果启用，您必须输入用户代码才能对报警系统进行布防或撤防。

## 报警控制面板

该集成为每个 Total Connect 位置提供一个报警控制面板。它使用您在 Total Connect 中的位置名称。例如，如果您在 Total Connect 中的位置名称为“Home”，Home Assistant 将使用 `alarm_control_panel.home`。

## 二进制传感器

该集成为每个 Total Connect 区域提供一个二进制传感器。要在 Home Assistant 中查看故障区域，您的 Total Connect 账户必须启用“Sensor Activities（传感器活动）”。您的报警监控公司可能会收取额外费用来启用此功能。如果可用，可以在 Total Connect 2 网页门户的 **Notifications** > **Sensor Activities** 中找到，或者在 Total Connect 移动应用的 **More** > **Settings** > **Notifications** > **Sensor Activities** 中找到。为您想要监控的每个区域启用此功能。未监控的区域在 Home Assistant 中将显示为 `Closed`。

Home Assistant 设备类别 `door` 被分配给 Total Connect 的进出区域、周界区域和移动区域，以及大多数报警面板按钮。如果区域被打开（在 Total Connect 中为故障或触发状态），传感器将显示为 `True`；如果关闭，则显示为 `False`。设备类别 `smoke` 被分配给 Total Connect 的烟雾探测器以及响应类型设置为“Fire No Verification”的报警面板按钮。如果检测到烟雾或按下相应按钮，传感器将显示为 `True`。设备类别 `gas` 被分配给 Total Connect 的一氧化碳探测器。如果检测到一氧化碳，传感器将显示为 `True`。

## 按钮

该集成为每个可旁路的区域提供一个旁路按钮。报警面板的 **Bypass All** 按钮将旁路所有故障或异常区域。报警面板的 **Clear Bypass** 按钮将清除所有被旁路的区域。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 诊断传感器

以下诊断传感器可用：

- 区域和报警面板的低电量（Low Battery）传感器在电量低时将为 `On`。
- 区域和报警面板的防拆（Tamper）传感器在被拆动状态下将为 `On`。
- 报警面板的电源（Power）传感器在主电源连接时将为 `On`，在使用备用电池运行时将为 `Off`。

## 自动化示例

```yaml
automation:
  - alias: "Alarm: Disarmed Daytime"
    triggers:
      - trigger: state
        entity_id: alarm_control_panel.home
        to: "disarmed"
    conditions:
      - condition: sun.is_up
    actions:
      - action: scene.turn_on
        target:
          entity_id: scene.on_disarmed_day_time

  - alias: "Alarm: Armed Away"
    triggers:
      - trigger: state
        entity_id: alarm_control_panel.home
        to: "armed_away"
    actions:
      - action: scene.turn_on
        target:
          entity_id: scene.on_armed_away

  - alias: "Alarm: Arm Home Instant at Sunset"
    triggers:
      - trigger: sun.sunset
    actions:
      - action: totalconnect.arm_home_instant
        target:
          entity_id: alarm_control_panel.home
```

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

删除集成后，请前往 Total Connect 并删除您为 Home Assistant 创建的用户账户。

## 数据更新

您的报警面板会联系 Total Connect 2.0 服务器以提供状态更新。这是一个“轮询集成”，每 30 秒联系一次 Total Connect 2.0 服务器以获取报警面板和传感器的状态。Home Assistant 无法与报警面板进行本地通信。

## 限制

轮询窗口为 30 秒。如果您的门在 30 秒内打开后又关闭，可能在 Home Assistant 中不可见。不建议基于门窗短期状态的自动化。

Total Connect API 提供的区域类型信息有限。许多区域仅被描述为“周界”，因此在 Home Assistant 中显示为 `door`。您可能需要手动调整一些实体。

一些报警面板集成了 Z-Wave、摄像头、智能锁或车库门开启器，这些附加设备可以通过 Total Connect 应用进行控制。此集成尚不支持感知或控制这些附加设备。

此集成无法“触发”报警面板或使警报响起。

## 故障排除

### 连接错误或服务不可用

该集成依赖于 Total Connect 2.0 服务器和您的互联网连接。请验证您的互联网是否正常工作，并检查 https://status.resideo.com/ 以了解服务器中断情况。

### 未知 ResultCode、ArmingState、ZoneType 或 ZoneStatus

Total Connect API 并未完整记录每个报警面板的所有模式，因此该集成是基于开发人员自己的硬件测试开发的。新的或不同的硬件可能会在 Home Assistant 日志中产生未知的 ResultCode、ArmingState、ZoneType、ZoneStatus 或类似消息。如果遇到这种情况，请为启用此集成的 `total-connect-client` [提交 issue](https://github.com/craigjmidwinter/total-connect-client/issues)。

---
title: Eurotronic Comet Blue
ha_release: 2026.5
ha_domain: eurotronic_cometblue
ha_integration_type: device
ha_category:
  - Thermostats & heating
ha_iot_class: Local Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@rikroe'
ha_platforms:
  - button
  - climate
  - diagnostics
  - number
  - sensor
description: 将 Eurotronic Comet Blue 恒温器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Eurotronic Comet Blue

**Eurotronic Comet Blue** 集成 允许您集成 Eurotronic Comet Blue（及类似）恒温器。

## 使用场景

您可以使用此集成读取恒温器状态、调节温度，并在 Home Assistant 中管理与日程相关的设置。

您还可以将恒温器与其他 Home Assistant 实体结合，围绕您的日常作息实现供暖自动化。例如，您可以：

- 根据日历事件或室外温度调整每日供暖日程，例如在较冷的日子提前开始供暖，并在这些条件不再适用时恢复您的常规日程。
- 当设备追踪器检测到您提前回家时，选择 **Comfort**（舒适）预设，而不是等待下一个预定的供暖时段。
- 在夏令时切换后同步恒温器的时钟，以使供暖日程与当地时间保持一致。
- 将恒温器的温度读数与独立的房间传感器进行比较，以帮助调整 **Setpoint offset**（设定点偏移），因为恒温器测量的是暖气片处的温度。

## 支持的设备

- Eurotronic Comet Blue
- Sygonix HT100 BT
- Xavax Hama
- Lidl Silvercrest RT2000BT

## 前提条件

在设置此集成之前，请确保满足以下要求：

1. [Bluetooth](/home-assistant/integrations/bluetooth) 集成已启用且正常工作。
2. 已启用蓝牙主动扫描。

一旦 [Bluetooth](/home-assistant/integrations/bluetooth) 集成启用并正常工作，Eurotronic Comet Blue 集成 将自动发现设备。

## 配置

要将 Eurotronic Comet Blue device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=eurotronic_cometblue)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=eurotronic_cometblue) 按钮。

- 搜索 **Eurotronic Comet Blue** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Device PIN`**：设备 PIN 码，共 6 位数字，默认为 `000000`。

## 支持的功能

此集成提供气候控制和恒温器配置实体。

Comet Blue 设备按照内部日程运行，也可以被临时手动控制。当日程处于活动状态时，恒温器会根据该日程在低温和高温目标温度之间切换。

如果您手动更改目标温度或使用预设，恒温器将在下一个日程切换点恢复到其编程的日程。

您可以通过提供的 动作 从 Home Assistant 读取和调整日程。

### 气候

气候实体允许您通过设置目标温度来控制恒温器，设备将自行尝试达到该温度。

作为快捷方式，气候平台支持以下预设：

- **Eco**（节能）：温度设置为日程低温温度。
- **Comfort**（舒适）：温度设置为日程高温温度。
- **Boost**（强力）：阀门完全打开。
- **Away**（离家）：度假模式当前处于活动状态。仅用于显示。
- **None**（无）：温度不属于上述任何一种。仅用于显示。

此外，还提供以下模式：

- **Off**（关闭）：阀门完全关闭。
- **Heat**（制热）：阀门完全打开。
- **Auto**（自动）：恒温器根据目标温度自动控制温度。

### 按钮

此集成为每台设备提供一个 **Sync time**（同步时间）按钮。按下此按钮可将恒温器的内部时钟与 Home Assistant 的当前时间同步。

### 数字

数字实体提供影响恒温器自动行为的特定设置。

- **Comfort setpoint**（舒适设定点）：用于 **Comfort** 预设以及日程开启时的温度。
- **Eco setpoint**（节能设定点）：用于 **Eco** 预设以及日程关闭时的温度。
- **Setpoint offset**（设定点偏移）：用于内部恒温器控制的温度校准。

### 传感器

设备会报告其当前电池电量，但读数可能不太准确。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 自动化示例

将这些示例作为起点。请将实体 ID 替换为您 Home Assistant 实例中的实体 ID。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 在夏令时切换后同步恒温器时钟

Home Assistant 每天早上 5:00 检查夏令时状态。当状态与前一天不同时，它会按下恒温器的 **Sync time**（同步时间）按钮。

- **触发器**：时间
  - **时间**：`05:00`
- **条件**：夏令时状态自前一天以来发生了变化
- **动作**：按下按钮
  - **目标**：客厅同步时间按钮

<details>
<summary>在夏令时切换后同步恒温器时钟的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Sync thermostat clock after daylight saving time change"
  triggers:
    - trigger: time
      at: "05:00:00"
  conditions:
    - "{{ now().timetuple().tm_isdst != (now() - timedelta(days=1)).timetuple().tm_isdst}}"
  actions:
    - action: button.press
      target:
        entity_id: button.living_room_sync_time
```

</details>

</details>

### 提前回家时选择 Comfort 预设

当设备追踪器变为 **home**（在家）时，此自动化会选择 **Comfort**（舒适）预设。如果度假模式处于活动状态，Home Assistant 无法更改预设。要关闭度假模式，请长按恒温器的 `MENU` 按钮，直到其重置。

- **触发器**：状态改变
  - **实体**：手机设备追踪器
  - **变为**：Home（在家）
- **动作**：设置恒温器预设模式
  - **目标**：客厅暖气片恒温器
  - **预设模式**：`comfort`

<details>
<summary>回家时选择 Comfort 的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Set thermostat to Comfort when I get home"
  triggers:
    - trigger: state
      entity_id: device_tracker.phone
      to: "home"
  actions:
    - action: climate.set_preset_mode
      target:
        entity_id: climate.living_room_radiator
      data:
        preset_mode: comfort
```

</details>

</details>

## 数据更新

此集成默认每 5 分钟从恒温器 轮询 一次数据。

## 已知限制

- 设备仅支持 0.5°C 的温度步进和 10 分钟的时间步进。
- 如果您手动更改目标温度或使用预设，恒温器将在下一个日程切换点恢复到其编程的日程。
- 如果恒温器处于度假模式，您无法从 Home Assistant 重置它。要重置它，请长按恒温器上的 `MENU` 按钮，直到其重置。

## 故障排除

### 连接性

由于数据是通过主动蓝牙连接刷新的，轮询 可能会因连接问题而失败。

如果您看到反复出现的连接问题，请尝试以下操作：

1. 将您的 Home Assistant 主机移近恒温器。
2. 在更靠近恒温器的位置添加 [ESPHome 蓝牙代理](/home-assistant/connectivity/bluetooth/#remote-adapters-bluetooth-proxies)。

### 查看设备诊断

此集成的每次设置包含一个恒温器。其诊断信息包括有关恒温器及其蓝牙连接的信息，以及转换后的数据和最近接收到的原始值。这些信息可以帮助排查转换或连接问题。要下载诊断信息，请按照[下载诊断信息的步骤](/home-assistant/docs/configuration/troubleshooting/#download-diagnostics)操作。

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

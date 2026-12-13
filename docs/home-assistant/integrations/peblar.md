---
title: Peblar
ha_release: 2025.1
ha_domain: peblar
ha_integration_type: device
ha_category:
  - EV charging
ha_iot_class: Local Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@frenck'
ha_platforms:
  - binary_sensor
  - button
  - diagnostics
  - event
  - number
  - select
  - sensor
  - switch
  - update
description: 将 Peblar Rocksolid EV 充电桩与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Peblar

**Peblar** 集成 集成可将 [Peblar Rocksolid EV Charger] 接入您的智能家居生态系统。它支持实时监控充电状态、跟踪能耗、控制充电行为，并将 EV 充电数据整合到 Home Assistant 能源仪表盘中。

[Peblar Rocksolid EV Charger]: https://peblar.com/

## 使用场景

Peblar 集成将您的 EV 充电桩连接到 Home Assistant，提供全面的数据和控制能力。以下是您在智能家居中可以从该集成中获益的方式：

- **实时监控 EV 充电** - 直接从仪表盘跟踪充电状态、当前功率和本次充电的能耗。
- **优化家庭能源管理** - 将充电桩添加到 Home Assistant 能源仪表盘，把 EV 充电纳入您的整体能源监控系统。
- **创建智能充电自动化**，例如：
  - 车辆充电完成时接收通知
  - 根据太阳能发电预测自动调整充电模式
  - 充电桩检测到错误或问题时收到警报
  - 在用电低谷时段安排充电
  - 根据电价和您的出行计划优化充电
- **及时更新软件** - 当您的 Peblar 充电桩有固件或自定义更新可用时接收通知。
- **远程控制充电** - 使用 Home Assistant 应用随时随地启动、停止或调整充电参数。

## 支持的设备

以下 Peblar Rocksolid EV 充电桩受此集成支持：

- Peblar Home
- Peblar Home Plus
- Peblar Business

## 前提条件

在设置 Peblar 集成之前，请确保：

- 您的 Peblar 充电桩已连接到家庭网络
- 您知道充电桩在网络中的主机名或 IP 地址
- 您拥有访问充电桩本地网页界面所用的密码

## 配置

要将 Peblar device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=peblar)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=peblar) 按钮。

- 搜索 **Peblar** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

### 配置参数

- **`Host`**：您的 Peblar 充电桩在家庭网络中的主机名或 IP 地址。
- **`Password`**：用于登录 Peblar 设备本地网页界面的密码。

上述配置之后也可以通过 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 进行调整，点击 [mdi:dots-vertical] 并选择 **Reconfigure**。

## 支持的功能

以下是该集成提供的实体的完整概览。

### 二进制传感器

以下二进制传感器可用：

- **Active error**：指示充电桩是否检测到错误。如果该传感器开启（状态：`on`），则表示检测到错误，否则为关闭（状态：`off`）。默认禁用。
- **Active warning**：指示充电桩是否发出了警告。如果该传感器开启（状态：`on`），则表示发出了警告，否则为关闭（状态：`off`）。默认禁用。
- **Socket lock**：指示电缆当前是否被锁定在充电桩中。当该传感器开启（状态：`on`）时，电缆未锁定；当其关闭（状态：`off`）时，电缆已锁定。这遵循 Home Assistant 锁传感器的约定，即 on 表示打开。

如果 **Active error** 或 **Active warning** 二进制传感器开启，您应查看充电桩的本地网页界面以获取有关错误或警告的更多信息。

:::important
其中一些二进制传感器默认禁用。如果您想使用它们，需要先启用。有关如何操作的更多信息，请参阅[启用或禁用实体](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)文档。
:::

:::note
**Socket lock** 二进制传感器仅在配备插座的 Peblar 充电桩上可用。
:::

### 按钮

该集成提供的按钮可用于在充电桩上触发操作。以下按钮可用：

- **Identify**：此按钮可用于识别充电桩。如果您有多个充电桩并想区分哪个是哪个，这会很有用。按下后，充电桩上的 LED 将闪烁几秒钟。默认禁用。
- **Restart**：此按钮可用于重启充电桩。如果充电桩未按预期响应，这会很有用。默认禁用。
- **Unlock socket**：此按钮将电缆从充电桩中释放，以便您可以手动拔出。当 **Keep socket locked** 开启且您想带走电缆时非常有用。仅在配备插座的 Peblar 充电桩上可用。

:::important
其中一些按钮默认禁用。如果您想使用它们，需要先启用。有关如何操作的更多信息，请参阅[启用或禁用实体](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)文档。
:::

### 事件

该集成提供一个事件实体：**Session authorization**。

每当使用 RFID 卡开始充电会话时它都会触发，并携带以下属性：

- `token`：该卡在充电桩上被赋予的名称，以便区分不同的人。
- `session_number`：充电桩为该会话分配的编号，随每次会话递增。
- `started_at`：充电桩根据自身时钟记录的会话开始时间。

:::note
**Session authorization** 实体仅在配备 RFID 读卡器的 Peblar 充电桩上可用。当充电桩设置为无需身份验证即可充电时，它不会报告新的会话授权事件，因为没有出示卡片。

Home Assistant 不会报告在它启动时已经在进行的会话。该会话在 Home Assistant 开始监视之前就已获得授权，此时报告它会给出错误的时间。
:::

### 数字

该集成提供以下数字（number）实体。

- **Charge limit**：使用此实体，您可以设置充电桩提供给电动汽车的最大电流。该实体的值以安培（A）为单位。该实体的最小值为 6 A，最大值取决于充电桩的配置。该值可以 1 A 为步进设置。

另外两个数字实体用于配置 **Custom solar** 充电模式。两者都是您电网连接上的功率，以瓦特（W）为单位，负值表示功率输出到电网：

- **Custom solar start threshold**：开始充电时的净功率。充电桩默认值为 -1300 W，即当您的房屋向外输出 1300 W 时开始充电，输出低于该值时停止。更接近零的值会更早开始充电，并从电网获取一些电力。正值允许在您的房屋仍从电网取电时开始充电，只要取电量低于您设置的值。
- **Custom solar grid target**：充电桩在充电时对您电网连接的目标。目标为 0 W 基本上就是仅用您的富余电力充电，负值会保持一定功率输出到电网，正值则会从电网额外取电以加快充电。这是一个目标而非保证：充电桩在充电时输出电流不会低于 6 A，因此在富余电力很少或没有富余时，无论您在此设置什么值，它都会从电网取电。

### 选择

该集成提供以下选择（select）实体。

#### 蜂鸣器音量

**Buzzer volume** 选择实体控制充电桩内置蜂鸣器的音量级别。以下选项可用：

- **Off**（状态：`off`）：蜂鸣器已禁用。
- **Low**（状态：`low`）：蜂鸣器以低音量播放。
- **Low medium**（状态：`low_medium`）：蜂鸣器以介于低和中等之间的音量播放。充电桩自身的网页界面不提供此级别。
- **Medium**（状态：`medium`）：蜂鸣器以中等音量播放。
- **High**（状态：`high`）：蜂鸣器以高音量播放。

:::note
**Buzzer volume** 选择实体仅在配备蜂鸣器的 Peblar 充电桩上可用。
:::

#### LED 亮度

**LED brightness** 选择实体控制充电桩上状态 LED 的亮度。以下选项可用：

- **Automatic**（状态：`automatic`）：充电桩根据环境光线条件自动调整 LED 亮度。
- **Bright**（状态：`bright`）：LED 设置为最大亮度。
- **Medium**（状态：`medium`）：LED 设置为中等亮度。
- **Dim**（状态：`dim`）：LED 设置为低亮度。
- **Off**（状态：`off`）：LED 关闭。

:::note
**LED brightness** 选择实体仅在支持 LED 亮度控制的 Peblar 充电桩上可用。
:::

#### 智能充电

**Smart charging** 选择实体反映与充电桩本地网页界面上显示的相同的智能充电状态，并允许您控制充电桩的充电行为。

以下选项可用：

- **Default**（状态：`default`）：电动汽车一连接，充电桩就会立即充电。
- **Fast solar**（状态：`fast_solar`）：充电桩将使用太阳能富余电力对电动汽车快速充电，但如果太阳能发电不足，也会使用电网电力。
- **Smart solar**（状态：`smart_solar`）：充电桩将使用太阳能富余电力对电动汽车充电，但如果太阳能发电不足，也会使用电网电力。
- **Pure solar**（状态：`pure_solar`）：充电桩仅使用太阳能富余电力对电动汽车充电。
- **Custom solar**（状态：`custom_solar`）：充电桩将使用太阳能对电动汽车充电，遵循您在 **Custom solar start threshold** 和 **Custom solar grid target** 中自行设置的启动阈值和电网功率目标。
- **Scheduled**（状态：`scheduled`）：充电桩将按照在充电桩上配置的时间表对电动汽车充电。

:::note
**Custom solar** 仅由运行 1.10 或更高版本固件的充电桩提供，且仅在充电桩配置了电表时可用。其运行所依据的设置是[数字](#numbers)和[开关](#switches)部分所述的 **Custom solar** 实体。
:::

### 传感器

Peblar 集成为 Home Assistant 提供大量传感器。

:::tip
将您的充电桩添加到 Home Assistant 能源仪表盘可以说是该集成最有用的功能。因此，建议通过将 **Lifetime energy** 传感器作为设备添加到能源仪表盘配置中，将您的 Peblar 充电桩添加到 Home Assistant 能源仪表盘。
:::

- **Current**：充电桩当前为电动汽车充电所消耗的电流（以安培为单位）。这是所有相位的合计值。此外，如果您的充电使用多个相位，还有三个针对相位的传感器可用：
  - **Current Phase 1**\*\*：充电桩在第 1 相上消耗的电流（以安培为单位）。
  - **Current Phase 2**\*\*：充电桩在第 2 相上消耗的电流（以安培为单位）。
  - **Current Phase 3**\*\*：充电桩在第 3 相上消耗的电流（以安培为单位）。
- **Lifetime energy**：充电桩自安装以来消耗的总能量（以千瓦时为单位）。**这是推荐在 Home Assistant 能源仪表盘中使用的传感器。**
- **Limit source**：当前生效的充电限制的来源/起因。来源可以是以下之一：
  - _Charging cable_（状态：`charging_cable`）：电流限制是充电电缆所能承受的最大电流。
  - _Current limiter_（状态：`current_limiter`）：电流限制由限流器设置。
  - _Dynamic load balancing_（状态：`dynamic_load_balancing`）：电流限制由动态负载均衡功能设置。
  - _External power limit_（状态：`external_power_limit`）：电流限制由外部功率限制器设置。
  - _Group load balancing_（状态：`group_load_balancing`）：电流限制由组负载均衡功能设置，该功能允许多个充电桩共享可用功率。
  - _Hardware limitation_（状态：`hardware_limitation`）：电流限制受充电桩硬件限制，无法提供更大电流。
  - _High temperature_（状态：`high_temperature`）：由于高温，电流受到限制。
  - _Household power limit_（状态：`household_power_limit`）：电流限制由家庭功率限制功能设置，该功能允许充电桩限制电流以防止家庭电力过载。
  - _Installer limitation_（状态：`installer_limitation`）：电流限制由安装人员设置，例如为了防止房屋保险丝过载。
  - _Local Modbus API_（状态：`local_modbus_api`）：电流限制由使用本地 Modbus API 的软件设置。
  - _Local REST API_（状态：`local_rest_api`）：电流限制由使用本地 REST API 的软件设置。Home Assistant 使用此 API 设置电流限制，因此如果您看到此状态，则表示电流限制很可能是通过 Home Assistant 设置的。
  - _OCPP smart charging_（状态：`ocpp_smart_charging`）：电流限制由 OCPP 智能充电功能设置。
  - _Overcurrent protection_（状态：`overcurrent_protection`）：由于过流保护，电流受到限制。
  - _Phase imbalance_（状态：`phase_imbalance`）：由于电气安装中的相位不平衡，电流受到限制。
  - _Power factor_（状态：`power_factor`）：由于电气安装中的低功率因数，电流受到限制。
  - _Solar charging_（状态：`solar_charging`）：电流限制由充电桩的太阳能充电功能设置。这意味着充电桩正在等待太阳能富余电力以开始充电。
- **Power**：充电桩为电动汽车充电所消耗的功率（以瓦特为单位）。这是所有相位的合计值。此外，如果您的充电使用多个相位，还有三个针对相位的传感器可用：
  - **Power Phase 1**\*\*：第 1 相上的功率消耗（以瓦特为单位）。
  - **Power Phase 2**\*\*：第 2 相上的功率消耗（以瓦特为单位）。
  - **Power Phase 3**\*\*：第 3 相上的功率消耗（以瓦特为单位）。
- **Session energy**：充电桩在当前充电会话期间消耗的总能量（以千瓦时为单位）。当新的充电会话开始时，该传感器会重置。虽然可以做到，但**不**建议在 Home Assistant 能源仪表盘中使用此传感器。请改用 **Lifetime energy** 传感器。
- **State**：充电桩的当前状态。状态可以是以下之一：
  - _Charging_（状态：`charging`）：充电桩当前正在为电动汽车充电。
  - _Error_（状态：`error`）：充电桩检测到错误，当前未在为电动汽车充电。
  - _Fault_（状态：`fault`）：充电桩检测到故障，当前未在为电动汽车充电。
  - _No EV connected_（状态：`no_ev_connected`）：充电桩当前未连接到电动汽车。
  - _Suspended_（状态：`suspended`）：充电桩当前未在为电动汽车充电，但已准备好在需要时开始充电。
  - _Invalid_（状态：`invalid`）：充电桩处于无效状态。
- **Uptime**\*\*：充电桩自上次重启以来运行的总时间。当充电桩重启时，该传感器会重置。
- **Voltage**：充电桩充电所使用的电压。仅在您的充电桩连接到单相电源时可用。
- **Voltage Phase 1**\*\*：第 1 相上的电压。仅在您的充电桩连接到至少两相电源时可用。
- **Voltage Phase 2**\*\*：第 2 相上的电压。仅在您的充电桩连接到至少两相电源时可用。
- **Voltage Phase 3**\*\*：第 3 相上的电压。仅在您的充电桩连接到三相电源时可用。

:::important
标有 \*\* 的传感器默认禁用。如果您想使用它们，需要先启用。有关如何操作的更多信息，请参阅[启用或禁用实体](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)文档。
:::

### 开关
该集成提供以下开关实体：

- **充电（Charge）**：此开关允许您启动或停止/暂停电动汽车的充电。如果您想暂时停止为电动汽车充电，例如避免在昂贵的用电高峰时段充电，这会很有帮助。
- **强制单相（Force single phase）**：此开关可用于强制充电桩使用单相为电动汽车充电。如果您想将充电桩的电流限制在单相，例如防止电气装置过载，这会很有用。
- **保持插座锁定（Keep socket locked）**：启用后，充电线将保持锁定在充电桩中。禁用后，一旦您的车辆断开连接，充电桩就会释放充电线，任何人都可以将其拔下并带走。在未插入任何充电线时开启此开关不会立即生效：充电桩会在下次插入充电线时将其锁定。
- **自定义太阳能始终充电（Custom solar always charge）**：启用后，**自定义太阳能（Custom solar）**模式将忽略其启动阈值。只要插入充电线就会立即开始充电，并从第一秒起遵循电网功率目标，最低为 6 A。

:::note
- 仅当您的充电桩连接到多个相位时，**强制单相（Force single phase）**开关才可用。如果您的充电桩连接到单相电源，则不会创建此开关。
- **保持插座锁定（Keep socket locked）**开关仅在配备插座的 Peblar 充电桩上可用。
- **自定义太阳能始终充电（Custom solar always charge）**开关实体仅在支持**自定义太阳能（Custom solar）**模式的充电桩上可用，该模式需要 1.10 或更高版本的固件以及已配置的电表。它可以随时设置，并在选择该模式时生效。
:::

### 更新

Peblar 集成为 Peblar 充电桩提供两个更新实体：

- **固件（Firmware）**：指示充电桩是否有可用的固件更新，并进行安装。固件可以看作是充电桩的操作系统。
- **定制（Customization）**：指示充电桩是否有可用的定制更新，并进行安装。定制可以看作是您登录充电桩本地网页界面时看到的用户界面。

:::important
如果两个更新都可用，请先安装定制更新。在定制更新仍然可用时，Home Assistant 不会安装固件更新。充电桩自身的网页界面也按相同的顺序安装它们。
:::

安装更新需要几分钟时间。充电桩首先下载软件包，然后自行重启。在重启期间，充电桩在 Home Assistant 中不可用。

Home Assistant 在更新安装期间不会显示进度百分比，因为充电桩不会报告进度。一旦充电桩重新上线，版本号就会更新。

## 数据更新

该集成使用本地轮询，即通过定期与家庭网络中的 Peblar 充电桩通信来检查所有实体的变化。

该集成使用三种不同的轮询频率：

- **每 10 秒**：更新所有传感器和二进制传感器，为您提供电动汽车充电状态的最新信息。
- **每 5 分钟**：检查充电桩的配置变化，影响所有配置实体，例如智能充电模式和电流限制。
- **每 2 小时**：检查充电桩本身的更新，确保您了解 Peblar 充电桩的任何可用更新。

尽管该集成使用本地轮询，但您从 Home Assistant 对 Peblar 充电桩所做的任何配置更改几乎会立即显示在充电桩上。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 示例

以下示例展示了如何在 Home Assistant 自动化中使用 Peblar 集成。这些示例只是一个起点，您可以将其作为灵感来创建自己的自动化。

欢迎为本文档贡献更多示例 ❤️。您是否使用 Peblar 充电桩创建了一个有用的自动化？考虑贡献出来，帮助其他用户充分利用他们的集成！

### 软件更新可用时通知

以下示例在您的 Peblar 充电桩有软件更新可用时，向您的移动设备发送通知。

```yaml
automation:
  - alias: "Peblar software update available"
    triggers:
      - trigger: state
        entity_id: update.peblar_firmware
        from: "off"
        to: "on"

    actions:
      - action: notify.send_message
        target:
          entity_id: notify.my_device
        data:
          title: "Peblar charger update available!"
          message: >
            There is a software update available for your Peblar charger.
            Please log in to the charger's local web interface to install
            the update.
```

### 自动化：通知谁开始了充电

以下示例发送一条通知，指明其卡片启动了充电会话的人员。卡片名称来自充电桩自身的授权列表。

```yaml
automation:
  - alias: "Peblar charging session started"
    triggers:
      - trigger: event.received
        target:
          entity_id: event.peblar_ev_charger_session_authorization
        options:
          event_type:
            - session_authorized

    actions:
      - action: notify.send_message
        target:
          entity_id: notify.my_device
        data:
          title: "Charging started"
          message: >
            {{ state_attr('event.peblar_ev_charger_session_authorization', 'token') }}
            started charging.
```

### 检测到问题时通知

以下示例自动化将在充电桩检测到错误或发出警告时发送通知。

```yaml
automation:
  - alias: "Peblar issue detected"
    triggers:
      - trigger: state
        entity_id:
          - binary_sensor.peblar_active_error
          - binary_sensor.peblar_active_warning
        from: "off"
        to: "on"
      - trigger: state
        entity_id: sensor.peblar_state
        to:
          - "error"
          - "fault"

    actions:
      - action: notify.send_message
        target:
          entity_id: notify.my_device
        data:
          title: "Peblar charger issue detected!"
          message: >
            An issue with your Peblar charger has been detected.
            Please check the charger's local web interface for more information.
```

## 该集成如何与您的充电桩通信

充电桩提供了不止一种接入方式，而该集成使用了其中的大部分。

该集成使用本地 REST API 来轮询电表、系统状态和 EV 接口，并授权充电会话。它使用充电桩的内部网页界面进行配置、固件版本和更新、RFID 和车辆列表以及电表历史记录。WebSocket 连接会报告充电会话的状态变化，从而促使集成刷新相关的轮询数据。

唯一不使用的是 Modbus API，它完全留给您自行使用。

## 已知限制

Peblar 充电桩并非所有功能都可以通过该集成使用。以下是已知的限制：

- Peblar API 目前在充电桩等待身份验证（例如使用 RFID 卡）才能开始充电时不会进行通信。因此，当充电桩实际上正在等待身份验证时，您会在 Home Assistant 中看到已暂停的充电状态。
- Home Assistant 会为您管理充电桩的本地 REST API。如果它被关闭，设置该集成会将其开启，之后它会保持开启。您可以在使用该集成的同时继续自行使用该 API。
- Peblar 也以白标产品的形式销售，例如 [CoolBlue BlueBuilt](https://www.coolblue.nl/en/charging-stations/our-charging-stations)、[Eneco Connectric®](https://www.eneco.nl/campagnes/laadpalen/) 和 [Shell Recharge](https://www.shell.nl/bedrijven/shell-fleet-solutions/elektrisch-laden/charging-at-home-and-office.html#laadoplossingen-voor-thuis)。其中一些运行由经销商锁定的固件：它们拒绝通用的 Peblar 固件，并可能停留在较旧的版本。在 CoolBlue BlueBuilt 充电桩上，该集成可以工作，但有以下例外：
  - 在固件 1.6.1+1+COOLBLUE-1 上：
    - 不会创建**固件（Firmware）**和**定制（Customization）**更新实体，因为充电桩不报告任何可用更新。
    - **插座锁（Socket lock）**二进制传感器始终显示插座为未锁定，因为该固件即使在线缆已锁定的情况下也将插座报告为未锁定。**保持插座锁定（Keep socket locked）**开关确实会锁定线缆。
    - **列出自动充电车辆（List autocharge vehicles）**、**添加自动充电车辆（Add autocharge vehicle）**和**删除自动充电车辆（Delete autocharge vehicle）**动作不起作用，因为该固件不提供自动充电车辆列表。
    - 不提供**自定义太阳能（Custom solar）**智能充电模式，因为它需要 1.10 或更高版本的固件。
  - 在固件 1.9.2+1+COOLBLUE-1 上：
    - **插座锁（Socket lock）**二进制传感器显示线缆是否已锁定，**解锁插座（Unlock socket）**按钮会释放线缆。
    - **列出自动充电车辆（List autocharge vehicles）**动作可以工作，但**添加自动充电车辆（Add autocharge vehicle）**和**删除自动充电车辆（Delete autocharge vehicle）**会失败，并出现充电桩错误 "This endpoint is not available when PLC hardware is not present or enabled"。
    - 固件 1.6.1+1+COOLBLUE-1 的其他例外情况仍然适用。

## 故障排除

如果您在使用 Peblar 充电桩集成时遇到问题，请尝试以下常规故障排除步骤：

1. 确保您的 Peblar 充电桩已通电并正确连接到家庭网络。
2. 确认您可以使用在 Home Assistant 中配置的相同主机名或 IP 地址直接访问充电桩的本地网页界面。
3. 如果集成显示为不可用，请尝试同时重启您的 Peblar 充电桩和 Home Assistant。

## 移除集成

该集成遵循标准的集成移除流程，无需额外步骤。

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

---
title: NRGkick
ha_release: 2026.2
ha_domain: nrgkick
related:
  - url: https://www.nrgkick.com/
  - title: NRGkick 网站
ha_integration_type: device
ha_category:
  - EV charging
ha_iot_class: Local Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@andijakl'
ha_platforms:
  - binary_sensor
  - device_tracker
  - diagnostics
  - number
  - sensor
  - switch
description: 通过本地 REST JSON API 集成 NRGkick Gen2 便携式电动车充电器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# NRGkick

**NRGkick** 集成 集成允许您使用 Home Assistant 监控 DiniTech 的 [NRGkick](https://www.nrgkick.com/) 便携式电动车充电器（Wallbox）。它支持实时监控充电状态、跟踪能耗、控制充电行为，并将电动车充电数据集成到 Home Assistant 能源仪表盘中。

该集成通过本地 REST JSON API 直接连接到本地网络中的设备，无需云连接。

## 使用场景

您可以使用 NRGkick 集成来：

- **实时监控电动车充电** - 直接在仪表盘上跟踪充电状态、当前功率、本次充电电量以及各相位的数值。
- **优化家庭能源管理** - 将充电器添加到 Home Assistant 能源仪表盘，将电动车充电纳入整体能源监控系统。
- **创建智能充电自动化**，例如：
  - 在充电停止或达到电量目标时接收通知
  - 根据太阳能余量控制充电电流（参见[太阳能余量充电示例](#automation-charge-your-ev-from-solar-surplus)）
  - 在电价高峰时段暂停充电
  - 响应充电器报告的警告或错误
- **在 SIM 型号上跟踪充电器位置** - 在地图视图和基于地理位置区域的自动化中使用 GPS 设备跟踪器。

## 支持的设备

以下 NRGkick 充电器受此集成支持：

- NRGkick Gen2（Smart Cable / Flexible Wallbox）

包括 16A 和 32A 版本，以及带蜂窝网络（SIM）和 GPS 功能的型号。

:::note
NRGkick 16A light 型号需要一次性购买"NRGkick App incl. Bluetooth/Wi-Fi connectivity"升级才能使用本地 API。
:::

## 不支持的设备

- NRGkick Gen1（仅支持蓝牙）

## 前提条件

- Home Assistant 和 NRGkick 设备需要处于同一本地网络。
- 您的 NRGkick 设备需要 SmartModule 固件 4.0.0.0 或更新版本。
- 需要在 NRGkick 应用中启用 REST JSON API。

启用 API 的步骤：

1. 在智能手机上打开厂商提供的 NRGkick 应用。
2. 前往 **Extended** > **Local API**。
3. 启用 **JSON API**。
4. 可选：启用身份验证并设置用户名和密码。

## 配置

要将 NRGkick device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nrgkick)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nrgkick) 按钮。

- 搜索 **NRGkick** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

如果您在 NRGkick 应用中启用了身份验证，请在设置过程中输入用户名和密码。

## 配置选项

- **`Host`**：NRGkick 设备的主机名或 IP 地址，例如 `nrgkick.local` 或 `192.0.2.10`。
- **`Username`**：HTTP Basic Authentication 的用户名（可选）。
- **`Password`**：HTTP Basic Authentication 的密码（可选）。

上述配置之后也可以通过 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 进行调整。在 **NRGkick** 集成上，选择 [mdi:dots-vertical]，然后选择 **Reconfigure**。

## 支持的功能

以下是该集成提供的实体的完整概览。

### 二进制传感器

该集成提供一个二进制传感器：

- **Charge permitted**：指示车辆当前是否被允许充电。如果该传感器为开启（状态：`on`），则允许充电。如果为关闭（状态：`off`），则不允许充电。

### 传感器

该集成会创建以下传感器：

:::tip
将充电器添加到 [Home Assistant 能源仪表盘](https://www.home-assistant.io/home-energy-management/)是此集成最实用的功能之一。建议将 **Total charged energy** 传感器添加到能源仪表盘配置中。
:::

#### 设备信息

##### 常规

- **Rated current**（A）：NRGkick 的最大额定电流。

##### 连接头

- **Connector phase count**：所连接配件的相数。
- **Connector max current**（A）：所连接配件的最大电流。
- **Connector type**：配件类型（例如 Type 2、CEE、家用插头）。
- **Connector serial**\*\*：配件序列号。

##### 电网

- **Grid voltage**（V）：检测到的电网电压类型。
- **Grid frequency**（Hz）：检测到的电网频率。

##### 网络

- **SSID**\*\*：当前连接的 Wi-Fi 网络名称。
- **Signal strength**\*\*（dBm）：Wi-Fi 信号强度（RSSI）。

##### 蜂窝网络（仅在可用时）

这些传感器仅在 NRGkick SIM 型号上可用。

- **Cellular operator**\*\*：蜂窝网络运营商。
- **Cellular signal strength**\*\*（dBm）：蜂窝信号强度（RSSI）。
- **Cellular mode**\*\*：蜂窝网络模式。

#### 设备数值

##### 能量

- **Total charged energy**（kWh）：累计总充电能量。这是推荐在 Home Assistant 能源仪表盘中使用的传感器。
- **Charged energy**（kWh）：最近一次充电会话的充电能量。虽然可以使用，但不建议在 Home Assistant 能源仪表盘中使用此传感器，因为它会在每次会话后重置。

##### 功率流

- **Offered charging current**（A）：发送给电动车的最大电流信号。这可能与设置的充电电流不同，例如在负载管理进行限制时。
- **Peak power**\*\*（W）：最近一次充电会话中的最高功率。
- **Total active power**（W）：所有相位的总有功功率。
- **Total reactive power**\*\*（var）：所有相位的总无功功率。
- **Total apparent power**\*\*（VA）：所有相位的总视在功率。
- **Total power factor**\*\*（%）：所有相位的功率因数。
- **Average voltage**（V）：所有相位的平均电压，包括未充电时。
- **Powerflow grid frequency**\*\*（Hz）：功率流数据中报告的电网频率。
- **L1 voltage**\*\*（V）：L1 相的电压。
- **L1 current**（A）：L1 相的电流。
- **L1 active power**（W）：L1 相的有功功率。
- **L1 reactive power**\*\*（var）：L1 相的无功功率。
- **L1 apparent power**\*\*（VA）：L1 相的视在功率。
- **L1 power factor**\*\*（%）：L1 相的功率因数。
- **L2 voltage**\*\*（V）：L2 相的电压。
- **L2 current**（A）：L2 相的电流。
- **L2 active power**（W）：L2 相的有功功率。
- **L2 reactive power**\*\*（var）：L2 相的无功功率。
- **L2 apparent power**\*\*（VA）：L2 相的视在功率。
- **L2 power factor**\*\*（%）：L2 相的功率因数。
- **L3 voltage**\*\*（V）：L3 相的电压。
- **L3 current**（A）：L3 相的电流。
- **L3 active power**（W）：L3 相的有功功率。
- **L3 reactive power**\*\*（var）：L3 相的无功功率。
- **L3 apparent power**\*\*（VA）：L3 相的视在功率。
- **L3 power factor**\*\*（%）：L3 相的功率因数。
- **Neutral current**\*\*（A）：中性线（N）上的电流。

##### 常规

- **Charging rate**：基于用户定义的电动车平均能耗计算的充电速率，单位为公里/小时。
- **Vehicle connected since**：根据设备报告的连接时间得出的时间戳。
- **Vehicle charging time**（s）：最近一次充电会话的充电时间。
- **Status**：充电状态。状态可以是以下之一：
  - _Standby_（状态：`standby`）：未连接车辆，充电器处于空闲状态。
  - _Connected_（状态：`connected`）：车辆已连接并就绪。
  - _Charging_（状态：`charging`）：车辆正在充电。
  - _Error_（状态：`error`）：充电器报告了错误。
  - _Wakeup_（状态：`wakeup`）：充电器正在唤醒或准备会话。
- **Charge count**：车辆插拔充电次数。
- **RCD trigger**：指示 RCD 是否被触发以及触发类型。
- **Warning**：设备报告的当前警告代码。
- **Error**：设备报告的当前错误代码。

##### 温度

- **Housing temperature**（°C）：NRGkick 外壳温度。
- **Connector L1 temperature**（°C）：配件第 1 相温度。
- **Connector L2 temperature**（°C）：配件第 2 相温度。
- **Connector L3 temperature**（°C）：配件第 3 相温度。
- **Domestic plug 1 temperature**（°C）：家用配件第 1 引脚温度。
- **Domestic plug 2 temperature**（°C）：家用配件第 2 引脚温度。

:::important
标记有 \*\* 的传感器默认处于禁用状态。如果要使用它们，需要先启用。有关如何操作的详细信息，请参阅[启用或禁用实体](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)文档。
:::

### 设备跟踪器

该集成会创建以下设备跟踪器：

- **GPS tracker**：设备当前位置（经纬度）和位置精度。

该设备跟踪器仅在 NRGkick SIM 型号上可用。

### 控制项

该集成会创建以下控制项。

#### 开关

- **Charging enabled**：打开以启用充电。关闭以暂停充电。

#### 数字输入

- **Charging current**（A）：设置充电电流（6 A 至您的设备和所连接配件支持的最大值）。
- **Phase count**：设置相数（1 至 3，取决于所连接的配件）。
- **Energy limit**（Wh）：为当前充电会话设置能量限制（0 = 无限制）。

### 关键实体

实体 ID 取决于设备在 Home Assistant 中的名称。以下示例假设默认设备名称为 `NRGkick`。

- `sensor.nrgkick_offered_charging_current`：发送的充电电流。
- `sensor.nrgkick_charged_energy`：充电能量。
- `sensor.nrgkick_total_charged_energy`：累计总充电能量。推荐用于 Home Assistant 能源仪表盘。
- `sensor.nrgkick_status`：充电状态。
- `binary_sensor.nrgkick_charge_permitted`：指示当前是否允许充电。
- `device_tracker.nrgkick_gps_tracker`：设备当前位置（仅限 SIM 型号）。
- `number.nrgkick_charging_current`：设置充电电流。
- `number.nrgkick_energy_limit`：为当前充电会话设置能量限制（0 = 无限制）。
- `number.nrgkick_phase_count`：设置相数。
- `switch.nrgkick_charging_enabled`：打开以启用充电。关闭以暂停充电。

## NRGkick 自动化示例

您可以将 NRGkick 控制项与家中的其他传感器结合，构建智能充电自动化。以下是一个入门示例。

### 自动化：利用太阳能余量为电动车充电

使用原本会输送到电网的太阳能为电动车充电。此蓝图会根据可用的余电量调整充电电流，可以在 1 相和 3 相之间切换，并在余电不足时暂停充电。

[![Open **Import blueprint** in your Home Assistant instance.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/)

要使用此蓝图，您需要一个电网功率传感器，用于测量电网接入点的功率，包括 NRGkick 使用的功率。该传感器必须至少每 10 秒更新一次。仅靠太阳能发电传感器是不够的。

该蓝图使用以下 NRGkick 实体：

- **Total active power**
- **Charging enabled**
- **Charging current**
- **Phase count**

在自动化开启期间，它会控制充电。如果想改为从电网充电，请关闭该自动化。有关设置的完整列表，请参阅[社区论坛上的蓝图讨论](https://community.home-assistant.io/t/nrgkick-charge-your-ev-from-solar-surplus-dynamic-current-1-3-phase-switching/1027907)。

## 数据更新

该集成通过 轮询 方式从设备获取更新。

- 轮询间隔：30 秒。

## 已知限制

- 该集成只能提供通过 NRGkick 本地 JSON API 可用的监控数据和控制项。仅在 NRGkick 应用中可用且未通过本地 JSON API 公开的设置和功能无法从 Home Assistant 管理（例如定时充电、太阳能充电）。不过，您可以使用可用的控制项和自动化在 Home Assistant 中构建类似功能。对于太阳能充电，您可以使用[太阳能余量充电蓝图](#automation-charge-your-ev-from-solar-surplus)。
- SIM 专属实体（如蜂窝传感器和 GPS 设备跟踪器）仅在支持 SIM 的型号上可用，因为只有这些设备提供相关数据。

## 故障排除

### 无法连接到设备

如果设置因连接错误而失败：

- 确认设备在您的网络中可达（例如启动 NRGkick 应用或在网页浏览器中输入设备 IP）。
- 确认已在 NRGkick 应用中启用 REST JSON API。
- 如果您使用了身份验证，请核对用户名和密码。

### 实体显示不可用

- 确认设备已通电并连接到 Wi-Fi 网络。
- 有时 NRGkick 设备在您的网络中不可达。可以通过拔掉设备电源、等待 30 秒后重新插上来重启设备。
- 在 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下，选择 **NRGkick**，然后重新加载该集成。

### 部分相位传感器缺失或显示未知

在使用单相电源充电时，这是正常现象。这些传感器通常只在三相电源可用且处于活动状态时才提供数值。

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

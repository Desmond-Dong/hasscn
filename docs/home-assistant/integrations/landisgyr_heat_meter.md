---
title: Landis+Gyr Heat Meter
ha_release: 2022.9
ha_domain: landisgyr_heat_meter
ha_integration_type: device
ha_category:
  - Meters & monitoring
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@vpathuis'
ha_platforms:
  - sensor
description: 关于如何将 Landis+Gyr 热量表设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Landis+Gyr Heat Meter

Home Assistant 的 **Landis+Gyr 热量表**集成（集成，integration）允许您读取 Landis & Gyr Ultraheat 设备的表计数值。这些设备通常用于区域供热。该集成已在 Landis & Gyr Ultraheat 50、UH50（型号 LUGCUH50）和 T550（型号 LGUHT550）上测试通过。其他型号也可能可以使用。T330 尚不受支持。

该设备通过光学接口读取。您需要一个连接到 Home Assistant 的红外（IR）读取头。您可以使用 USB 红外读写头（IEC 62056-21），也可以使用连接到 ESPHome 设备的 TTL 红外读写头。

![USB 红外读取头](/home-assistant/images/integrations/landisgyr_heat_meter/usb_ir_reader.png)

## 配置

要将 Landis+Gyr Heat Meter device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=landisgyr_heat_meter)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=landisgyr_heat_meter) 按钮。

- 搜索 **Landis+Gyr Heat Meter** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 传感器

该集成将创建以下传感器：

- 热量用量（GJ 或 MWh）
- 体积用量（m3）

热量用量以 GJ（UH50）或 MWh（T550）报告。（注意：1 GJ = 0.277778 MWh。）

从设备读取的其他数据将作为诊断实体添加：

- 所有权编号
- 去年体积（m3）
- 去年热量（GJ 或 MWh）
- 错误编号
- 设备编号
- 测量周期分钟数
- 最大功率（kW）
- 去年最大功率（kW）
- 最大流量（m3ph）
- 去年最大流量（m3ph）
- 最高供水温度（°C）
- 最高回水温度（°C）
- 去年最高供水温度（°C）
- 去年最高回水温度（°C）
- 运行小时数
- 故障小时数
- 去年故障小时数
- 年度设定日
- 月度设定日
- 表计日期时间
- 量程（m3ph）
- 设置与固件
- 供水小时数

## 能源仪表盘

热量用量或体积用量均可在能源仪表盘上用作“燃气”。如果您的设备以 GJ 报告，请输入每 GJ 的价格。如果您的设备以 MWh 报告，请输入每 MWh 的价格。在这两种情况下，能源仪表盘都会将用量转换为 kWh。

## 轮询设备

默认情况下，轮询每天仅进行一次（以及在添加集成后立即进行一次）。一些资料声称，每次读取热量表数值会使电池寿命减少约 30 分钟，但这尚未得到证实。

### 手动轮询（可选）

如需详细控制设备轮询的时间，请禁用该集成的默认轮询，并创建一个自动化来更新其中一个实体（其他实体也会随之更新）。

如果您熟悉 YAML，可以使用以下代码：

```yaml
alias: Heat Meter update
triggers:
  - minutes: "/10"
    trigger: time_pattern
actions:
  - target:
      entity_id: sensor.heat_meter_heat_usage_gj  # If your device reports MWh this will be heat_meter_heat_usage_mwh
    action: homeassistant.update_entity
mode: single
```

有关如何定义自定义轮询间隔的更详细步骤，请按照以下流程操作。

#### 定义自定义轮询间隔

如果您想定义设备轮询数据的特定时间间隔，可以禁用默认的轮询间隔，并创建自己的轮询自动化。

要关闭默认轮询并创建自己的轮询自动化，请按照以下步骤操作：

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，并选择您的集成。
2. 在集成条目上，选择三个点 [mdi:dots-vertical] 菜单，然后选择**系统选项**。
3. 关闭**启用变更轮询**，然后选择**更新**。
   - 如果 Home Assistant 要求您重启，请重启它。
4. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，并选择**创建自动化** > **创建新自动化**。
5. 添加您希望轮询数据时的触发器和条件。
6. 选择**添加动作**，选择**按类型**，选择**执行动作**，然后选择**执行动作**旁边的 **+**。
7. 在**动作**下，搜索并选择[**更新实体**](/home-assistant/actions/homeassistant.update_entity/)动作。
8. 在**要更新的实体**下，选择您想要轮询的实体。
   - 您只能选择实体。不支持区域、设备和标签。
9. 选择**保存**。

许多集成最多每 10 秒更新一次数据。如果您更频繁地轮询，Home Assistant 会等到 10 秒过后才会再次更新数据。

## 使用 USB 线缆或 ESPHome 线缆

热量表通过一个夹在表计光学端口上的小型红外（IR）读写头读取。您可以通过两种方式连接该读取头：

- **USB 红外读取头**：直接插入运行 Home Assistant 的机器，无需任何额外设置即可工作。
- **TTL 红外读取头**：连接到 ESP 设备（例如 ESP32），并通过 ESPHome 经由您的网络以无线方式连接到 Home Assistant。

如果您想要无线设置，请将 TTL 红外读取头与 ESP 设备配合使用。USB 红外读取头无法以这种方式使用，因为 ESPHome 尚不支持 USB 红外读取头。

将以下内容添加到您的 ESPHome 配置中：
```yaml
uart:
  - id: meter_uart
    tx_pin: YOUR_BOARD_TX_PIN   # For example GPIO17
    rx_pin: YOUR_BOARD_RX_PIN   # For example GPIO18
    baud_rate: 300
    data_bits: 7
    parity: EVEN
    stop_bits: 1

serial_proxy:
  - id: meter_serial_proxy
    uart_id: meter_uart
    # Name shown in Home Assistant.
    name: "Heat meter IR cable"
    port_type: TTL
```

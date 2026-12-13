---
title: Ecoforest
ha_release: 2023.10
ha_domain: ecoforest
ha_integration_type: device
ha_category:
  - Thermostats & heating
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@pjanuario'
ha_platforms:
  - number
  - sensor
  - switch
description: 将 Ecoforest 壁炉与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Ecoforest

**Ecoforest** 集成 集成允许在 Home Assistant 中监控和控制本地 [Ecoforest](https://ecoforest.com) 壁炉。

目前 Home Assistant 中支持以下设备平台：

- [Number](#number)
- [Switch](#switch)
- [Sensor](#sensor)

## 前提条件

要配置 Ecoforest 集成，你需要输入你的 Ecoforest 凭据，这些凭据与你在制造商应用中使用的相同。下图展示了如何获取凭据：

- 用户名：使用设备序列号，如图中 1 所示。
- 密码：使用 Wi-Fi 密码的前 8 个字符，如图中 4 所示。

![Ecoforest Credentials](/home-assistant/images/integrations/ecoforest/credentials.png)

## 配置

要将 Ecoforest device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ecoforest)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ecoforest) 按钮。

- 搜索 **Ecoforest** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 支持的型号

任何与 [Ecoforest Home](https://ecoforesthome.com/) 配合使用的 Ecoforest 设备都应受到支持，此集成已确认支持：

- Ecoforest Cordoba Glass（使用固件版本 `30Abr19_v2z`）

## Number

Ecoforest 集成为设备功率级别提供一个数字（number）实体。

## Switch

Ecoforest 集成为设备的开和关状态提供一个开关（switch）实体。

## Sensor

Ecoforest 集成提供多个传感器以监控各种功能：

- temperature：用于当前环境温度的传感器
- cpu_temperature：用于当前 CPU 温度的传感器
- gas_temperature：用于当前气体温度的传感器
- ntc_temperature：用于当前 <abbr title="negative temperature coefficient">NTC</abbr> 探头温度的传感器
- status：用于设备当前状态的传感器。可能的值为：off（关闭）、starting（启动中）、pre-heating（预热中）、on（开启）、shutting down（关闭中）、standby（待机）、alarm（报警）。
- alarm：用于设备当前报警的传感器。可能的值为：air depression（气压不足）、pellets（颗粒燃料）、CPU overheating（CPU 过热）、unknown（未知）。
- depression：用于当前进气压力的传感器。
- working_hours：用于设备总工作小时数的传感器。
- ignitions：用于设备总点火次数的传感器。
- live_pulse：用于当前 live pulse 持续时间的传感器。
- pulse_offset：用于当前等待脉冲持续时间的传感器。
- extractor：用于当前排风机速度的传感器。
- convecto_air_flow：用于当前设备空气流速的传感器。

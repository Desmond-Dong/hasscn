---
title: air-Q
ha_release: 2022.12
ha_domain: airq
ha_integration_type: hub
ha_category:
  - Air quality
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@Sibgatulin'
  - '@dl2080'
ha_platforms:
  - diagnostics
  - number
  - sensor
description: 如何将 air-Q 集成到 Home Assistant 的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# air-Q

**air-Q** 集成 允许将您的 [air-Q](https://www.air-q.com/) 设备提供的传感器集成到 Home Assistant 中。

## 配置

要将 air-Q hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=airq)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=airq) 按钮。

- 搜索 **air-Q** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

您的 air-Q 设备可以在网络上被自动发现。当 Home Assistant 发现新的 air-Q 设备时，它会在界面中显示为一条通知。选择该通知并输入您的设备密码即可完成设置。

如果您的设备未被自动发现，您可以手动进行设置。在手动配置过程中，系统会提示您输入 设备 的 IP 地址或序列号的前 5 个字符，以及设备密码。

为了使此集成能够与设备通信，两者必须连接到同一个 Wi-Fi 网络。

设置完成后，将为您 设备 中发现的每个 传感器 创建单独的 实体。

## 传感器

目前，此集成支持以下传感器：

| 传感器名称           | 测量单位            |
|----------------------|---------------------|
| 乙醛                 | µg/m³               |
| 氨                   | µg/m³               |
| 砷化氢               | µg/m³               |
| 溴                   | µg/m³               |
| CH4S                 | µg/m³               |
| 氯                   | µg/m³               |
| ClO2                 | µg/m³               |
| 一氧化碳             | mg/m³               |
| 二氧化碳             | ppm                 |
| 二硫化碳             | µg/m³               |
| 露点                 | °C                  |
| 乙醇                 | µg/m³               |
| 乙烯                 | µg/m³               |
| 甲醛                 | µg/m³               |
| F2                   | µg/m³               |
| 硫化氢               | µg/m³               |
| 氯化氢               | µg/m³               |
| 氰化氢               | µg/m³               |
| 氟化氢               | µg/m³               |
| 健康指数             | %                   |
| 湿度（相对）         | %                   |
| 绝对湿度             | g/m³                |
| 氢气                 | µg/m³               |
| 过氧化氢             | µg/m³               |
| 甲烷                 | %                   |
| 霉菌指数             | %                   |
| N2O                  | µg/m³               |
| 一氧化氮             | µg/m³               |
| 二氧化氮             | µg/m³               |
| 有机酸               | ppb                 |
| 氧气                 | µg/m³               |
| 臭氧                 | µg/m³               |
| 性能指数             | %                   |
| PH3                  | µg/m³               |
| PM1、PM25、PM10      | µg/m³               |
| 压力                 | hPa                 |
| 相对压力             | hPa                 |
| 丙烷                 | %                   |
| 制冷剂 R-32          | %                   |
| 制冷剂 R-454B        | %                   |
| 制冷剂 R-454C        | %                   |
| SiH4                 | µg/m³               |
| 二氧化硫             | µg/m³               |
| 噪音                 | dBa                 |
| 噪音（最大值）       | dBa                 |
| 氡                   | Bq/m³               |
| 温度                 | °C                  |
| 病毒指数             | %                   |
| VOC                  | ppb                 |
| VOC（工业）          | ppb                 |

PM1、PM25 和 PM10 分别对应直径小于 1µm、2.5µm 和 10µm 的颗粒物浓度

### 虚拟传感器和指数

所有四种受支持的指数——健康、性能、霉菌和病毒——均采用一致的刻度：**0%（高风险）** 至 **100%（无风险/最佳）。**

- **病毒指数：** 使用 CO2 作为气溶胶负荷的替代指标。它评估房间通风是否充足，以最大程度降低空气传播病原体的风险。
- **霉菌指数：** 通过分析温度和相对湿度的变化趋势，评估长期形成霉菌的风险。
- **启用：** 诸如“相对压力”、“病毒指数”和“霉菌指数”之类的虚拟传感器默认处于停用状态。您可以在 air-Q 移动应用的 **设置** > **传感器** 中启用它们。

## 附加配置

集成初始化完成后，用户可以配置以下两个参数中的任意一个：

- **显示由设备平均后的值**。默认值：`on`。在默认配置下，air-Q 会对传感器值的数据流进行平均处理。此平均处理的强度可以在设备端进行配置（不通过 HA 提供）。但此集成允许您在轮询设备的平均值和原始数据之间进行切换。要轮询设备中噪声较大的传感器读数，请将 **显示由设备平均后的值** 设置为 `off`。

- **裁剪负值**。默认值：`on`。出于基线校准的目的，某些传感器值可能会短暂变为负值。默认行为是将此类值裁剪为 0。

## LED 控制

除了传感器读数之外，此集成还会将设备 LED 灯条的亮度作为名为 `number.<device_name>_led_brightness` 的 `number` 实体公开。您可以在“概览”面板或自动化中手动设置亮度（0–100）。将其设置为 0 将关闭 LED。

## 故障排查

如需进行故障排查或报告问题，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)并重启集成。一旦问题再次出现，请停止调试日志记录，这将触发调试日志文件的下载。
启用调试日志会对系统性能产生轻微影响，不建议长期使用。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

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

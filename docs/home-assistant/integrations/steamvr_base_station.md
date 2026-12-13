---
title: SteamVR Base Station
ha_release: 2026.11
ha_domain: steamvr_base_station
ha_integration_type: device
ha_category:
  - Gaming
ha_iot_class: Local Push
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@g4bri3lDev'
ha_platforms:
  - binary_sensor
  - button
  - diagnostics
  - select
  - sensor
  - switch
description: 通过蓝牙使用 Home Assistant 控制 Valve Index 基站的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# SteamVR Base Station

**SteamVR Base Station** 集成 集成可让您通过低功耗蓝牙（Bluetooth Low Energy）控制 Valve Index 基站。

## 使用场景

- 在夜间或家中无人时让基站进入睡眠，避免其电机和激光持续运行。
- 当您的游戏电脑开机时唤醒基站，以便您戴上头显时它们已准备就绪。
- 一目了然地查看基站是开启、启动中、待机还是睡眠状态。

## 支持的设备

- SteamVR Base Station 2.0，即与 Valve Index 配套使用的基站

## 不支持的设备

- SteamVR Base Station 1.0，即与初代 HTC Vive 配套使用的基站

## 前提条件

- 一个支持主动连接的 [Bluetooth](/home-assistant/integrations/bluetooth/) 适配器或 [ESPHome](/home-assistant/integrations/esphome/) 蓝牙代理。

## 配置

要将 SteamVR Base Station device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=steamvr_base_station)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=steamvr_base_station) 按钮。

- 搜索 **SteamVR Base Station** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

范围内的基站会被自动发现。

- **`Device`**：选择要添加的基站。其名称（LHB-…）印在基站背面。

## 支持的功能

### 二进制传感器

- **Problem（问题）**：当基站报告故障时开启。

### 按钮

- **Identify（识别）**：让基站的 LED 闪烁白光约 20 秒，以便区分各个基站。

### 选择器

- **Power mode（电源模式）**：将基站切换为开启、待机或睡眠。从待机状态约 1 秒即可恢复开启，从睡眠状态约需 11 秒。在不支持待机的固件上，待机选项会被隐藏。
- **Channel（信道）**：基站的追踪信道，范围为 1 到 16。SteamVR 通常会自行分配信道，因此仅在需要解决冲突时才更改。默认禁用。

### 传感器

- **Power state（电源状态）**：基站是开启、启动中、待机还是睡眠。
- **Signal strength（信号强度）**：基站最近一次广播的蓝牙信号强度，单位为 dBm。默认禁用。

### 开关

每个基站都有一个以该基站命名的开关。打开开关可唤醒基站。关闭开关可让基站进入睡眠，从而停止其电机和激光。

## SteamVR Base Station 自动化示例

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：夜间让基站进入睡眠

确保基站在夜间处于睡眠状态，即使您忘记关闭它们。

- **触发器**：时间：01:00:00
- **动作**：关闭开关
  - **目标**：您的基站

<details>
<summary>夜间让基站进入睡眠的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Put the base stations to sleep at night"
  triggers:
    - trigger: time
      at: "01:00:00"
  actions:
    - action: switch.turn_off
      target:
        entity_id:
          - switch.lhb_747a9bc5
          - switch.lhb_5e72f725
```

</details>

</details>

## 数据更新

基站通过蓝牙广播其电源状态和信道，因此 Home Assistant 无需 轮询 即可更新实体。在设置期间、集成加载时以及发送命令时，会短暂建立连接以读取设备信息。

## 已知限制

- 每条命令都会建立一个短暂的蓝牙连接，因此命令并非即时生效。蓝牙适配器或代理需要有空闲的连接槽位，否则命令会失败。
- 基站从睡眠状态恢复开启约需 11 秒。如果您需要基站立即就绪，请改用待机模式，待机模式约需 1 秒。

## 故障排除

### 症状：设置或命令因连接错误而失败

#### 解决方法

确保基站位于具有空闲连接槽位的蓝牙适配器或代理的范围内，然后重试。

## 诊断

诊断下载内容包括基站的设备信息、其最近已知的状态，以及其最近一次蓝牙广播的原始数据，这可以帮助开发者在无法接触硬件的情况下重现问题。基站名称、序列号和蓝牙地址会被脱敏处理。
报告问题时请附上下载的文件。更多信息，请参阅[下载诊断信息](/home-assistant/docs/configuration/troubleshooting/#download-diagnostics)。

## 移除集成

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

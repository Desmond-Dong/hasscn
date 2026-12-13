---
title: AirGradient
ha_release: 2024.6
ha_domain: airgradient
works_with:
  - local
ha_integration_type: device
ha_category:
  - Air quality
ha_iot_class: Local Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@airgradienthq'
  - '@joostlek'
ha_platforms:
  - button
  - diagnostics
  - number
  - select
  - sensor
  - switch
  - update
description: 在 Home Assistant 中设置 AirGradient 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# AirGradient

**AirGradient** 集成 将从您的 [AirGradient 设备](https://www.airgradient.com/)获取数据。
AirGradient 打造室内、室外和便携式空气质量监测仪，让您了解空气质量是否健康。它们测量 PM2.5、CO2、TVOC 和 NOx 等指标。软件和硬件均为开源，允许您自定义或扩展设备功能。

## 使用场景

- 监测室内和室外空气质量。
- 当 CO2 水平过高时提醒开窗。
- 根据空气质量控制通风系统。

## 适用于 Home Assistant 认证设备

:::important
使用旧版本地 API 的设备需要 [固件](https://www.airgradient.com/documentation/firmwares) 版本 3.1.1 或更高版本才能被 Home Assistant 设置或发现。此最低版本要求不适用于便携式监测仪 AirGradient Go。
:::

## 配置

要将 AirGradient device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=airgradient)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=airgradient) 按钮。

- 搜索 **AirGradient** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：AirGradient 设备的 IP 地址或主机名。

## 支持的功能

根据您的设备型号及其支持的功能，可以使用以下实体。

### 可用传感器

集成将从每台设备获取数据。支持以下传感器：

- 二氧化碳
- 湿度
- 氮氧化物指数
- PM0.3 计数
- PM1 密度
- PM2.5 密度
- PM10 密度
- 原始氮氧化物
- 原始总挥发性有机化合物
- 原始 PM2.5
- 信号强度
- 温度
- 总挥发性有机化合物指数
- 电池电量百分比
- 电池电压（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）
- 输入电压（默认禁用）
- PM0.5 颗粒物计数（默认禁用）
- PM1 颗粒物计数（默认禁用）
- PM2.5 颗粒物计数（默认禁用）
- PM5 颗粒物计数（默认禁用）
- PM10 颗粒物计数（默认禁用）

输入电压测量的是充电输入电压；它并不表示电池是否正在充电。

当您通过 AirGradient 仪表盘而非本地方式控制设备时，有几个配置实体可作为传感器用于自动化：

- CO2 自动基线校准天数
- NOx 学习偏移量
- 总挥发性有机化合物学习偏移量
- LED 灯条使用的数据
- LED 灯条亮度
- 显示温度单位
- 显示 PM 标准
- 显示亮度

### 可用配置实体

集成提供了一些配置实体，用于自定义设备体验。
将**配置来源**设置为**本地**即可访问支持的设置以及校准或测试按钮。当来源设置为**云端**时，配置来源选择器本身仍然可用。
支持以下实体：

- 显示温度单位
- 显示亮度
- LED 灯条亮度
- 请求 CO2 校准
- 请求 LED 灯条测试
- 切换是否与 AirGradient 共享数据
- 配置来源
- LED 灯条使用的数据
- 显示 PM 标准
- 海拔单位
- 测量间隔
- CO2 自动基线校准天数
- NOx 学习偏移量
- 总挥发性有机化合物学习偏移量
- GPS 模式
- 前置 LED 亮度
- 后置 LED 亮度
- 触摸 LED 强度
- 蜂鸣器
- 云端连接

在具有**云端连接**设置的设备上，将其关闭会禁用云端通信，同时保持与 Home Assistant 的本地连接可用。

### 更新

AirGradient 集成提供一个更新实体，用于检查 AirGradient 设备的固件更新。
要安装更新，需要重启设备。

## 数据更新

此集成使用本地 轮询，即通过与 AirGradient 设备定期通信来检查所有实体的变化。

**测量间隔**设置控制设备进行测量的频率（1 到 3600 秒）。无论此设置如何，Home Assistant 仍会每分钟获取最新测量数据。

集成将每分钟从设备获取一次数据。

集成每小时检查一次固件更新。

## 动作

此集成不提供额外的动作。此集成可用的所有动作均由其各自的实体提供。

## 示例

以下示例展示了如何在 Home Assistant 自动化中使用 AirGradient 集成。这些示例仅作为起点，您可以以此为灵感创建自己的自动化。

### CO2 水平过高时通知

以下示例在 CO2 水平超过 1000 ppm 时向您的移动设备发送通知。

```yaml
automation:
  - alias: "Notify when CO2 level is too high"
    triggers:
      - trigger: numeric_state
        entity_id: sensor.airgradient_carbon_dioxide
        above: 1000

    actions:
      - action: notify.send_message
        target:
          entity_id: notify.my_device
        data:
          title: "High CO2 Level Alert"
          message: >
            The CO2 level is too high at {{ states('sensor.airgradient_carbon_dioxide') }} ppm.
            Please consider ventilating the room.
```

## 已知限制

AirGradient 集成目前有以下限制：
- 更新实体无法自动安装更新。安装更新后，您需要手动重启设备。

## 故障排除

如果您在使用 AirGradient 集成时遇到问题，请尝试以下常规故障排除步骤：

1. 确保您的 AirGradient 已通电并正确连接到家庭网络。
2. 如果集成显示为不可用，请尝试同时重启您的 AirGradient 和 Home Assistant。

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

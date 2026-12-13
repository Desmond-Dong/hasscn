---
title: Probe Plus
ha_release: 2025.6
ha_domain: probe_plus
ha_integration_type: device
ha_category:
  - Cooking
ha_iot_class: Local Push
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@pantherale0'
ha_platforms:
  - sensor
description: 关于如何将 Probe Plus 食物温度探针集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Probe Plus

**Probe Plus** 集成 允许您通过 Home Assistant 查看 [Probe Plus](https://play.google.com/store/apps/details?id=com.yscoco.thermoex) 支持的食物温度探针的详细信息。

如果您的探针在 Home Assistant 主机的蓝牙范围内，并且 [Bluetooth](/home-assistant/integrations/bluetooth) 集成已完全加载，那么只要型号名称以 FM2 开头，探针就会被自动发现。如果您手动配置设备，则需要在设置过程中保持探针处于开启状态。

集成设置完成后，Home Assistant 将每 15 秒尝试连接一次您的探针。这意味着在您将探针从充电座中取出到 Home Assistant 连接上它之间，有时会有短暂的延迟。

## 配置

要将 Probe Plus device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=probe_plus)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=probe_plus) 按钮。

- 搜索 **Probe Plus** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Device`**：作为您探针的蓝牙设备。

## 可用功能

### 传感器

- **电池电量**：中继器和探针的当前电池电量。
- **温度**：探针的当前温度读数。
- **探针信号强度**：探针与其充电座之间的信号强度。
- **中继器电压**：充电座内电池的电压（并非所有型号都支持）。
- **探针电压**：探针内部电池的电压。

## 支持的设备

以下设备已通过此集成成功测试：

- FMC210/FMC213

如果您已使用其他探针型号成功测试了此集成，请通过完善本文档或在 GitHub 上提交 issue 告诉我们。

## 可能的使用场景

此集成可用于监控食物温度，您可以将其与 Home Assistant Voice 结合使用，在食物烹饪完成时提醒您。此外，由于支持多个探针，如果您正在烹饪一顿丰盛的家庭大餐，您可以在一个仪表盘上查看所有食物的温度。

## 已知限制

- 当此集成为您的设备配置后，您将无法使用官方应用，因为一次仅支持一个连接。
- 此集成假定探针配置为以摄氏度读取温度。如果您使用的是华氏度，请确保在设置之前已在应用中更改此设置。可以使用模板辅助元素（helper）在单位之间进行转换。

## 故障排除

<details>
<summary>未发现或找到设备</summary>

请确保您的探针已从充电座中取出，并且充电座在您的 Home Assistant 实例的蓝牙范围内。如果您的实例距离太远，[ESPHome 蓝牙代理](https://esphome.io/components/bluetooth_proxy/)是扩大范围的好方法。在 Probe Plus 集成中开启调试设置并检查您的日志。

</details>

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

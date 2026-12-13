---
title: IOmeter
ha_release: 2025.3
ha_domain: iometer
ha_integration_type: device
ha_category:
  - Meters & monitoring
ha_iot_class: Local Push
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@jukrebs'
ha_platforms:
  - binary_sensor
  - sensor
description: 将 IOmeter 集成到 Home Assistant 中的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# IOmeter

**IOmeter** 集成 集成通过本地 HTTP API 从您的 [IOmeter](https://iometer.de/produkt/) 设备获取数据。

IOmeter 是一家德国公司，提供用于读取电表的 IOmeter 设备。

:::important
要让 Home Assistant 使用 IOmeter，Core/Bridge 固件版本应至少为 62/69。
:::

## 配置

要将 IOmeter device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=iometer)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=iometer) 按钮。

- 搜索 **IOmeter** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

### 配置参数

- **`IP address`**：您的 IOmeter 的 IP 地址。

## 数据更新

该集成将每十秒轮询一次 IOmeter Bridge 以获取新值，从而更新其传感器。我们建议为 IOmeter Core 使用 USB-C 供电，而不是电池。

## 可用传感器

支持以下传感器：

- Power (W)：有功功率
- Total energy usage (kWh)：电表使用了多少电能
- Total energy usage T1 (kWh)：电表在费率 T1 下使用了多少电能
- Total energy usage T2 (kWh)：电表在费率 T2 下使用了多少电能
- Total energy returned (kWh)：电表向电网回馈了多少电能
- Meter number：电表编号
- Pin status：电表 PIN 状态
- Core battery level：IOmeter Core 的电池电量（百分比）
- Core power status：IOmeter Core 使用电池还是 USB-C 供电
- Signal strength WiFi：Bridge 的 WiFi 连接强度
- Signal strength Core/Bridge：Core 与 Bridge 之间的 Sub-GHz 连接强度
- Core/Bridge connection status：Core 与 Bridge 是否已连接
- Core attachment status：IOmeter Core 是否已安装到电表上

## 故障排除

此集成没有常见的已知问题。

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

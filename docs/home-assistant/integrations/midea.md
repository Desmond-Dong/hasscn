---
title: Midea
ha_release: 2026.8
ha_domain: midea
ha_integration_type: device
ha_category:
  - Heat pumps & air conditioning
  - Appliances & cleaning
  - Water heaters
ha_iot_class: Local Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@chemelli74'
  - '@rokam'
ha_platforms:
  - binary_sensor
  - button
  - climate
  - diagnostics
  - fan
  - humidifier
  - light
  - number
  - select
  - sensor
  - switch
  - time
  - water_heater
description: 介绍如何将使用 Midea 协议的设备接入 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Midea

**Midea** 集成 集成让您可以监控和控制使用 Midea 协议的家用电器，并通过本地网络与它们直接通信。由于 Midea 也为许多其他品牌代工生产家电，此集成不仅适用于以“Midea”品牌销售的设备，也适用于使用相同协议的贴牌设备。

所有控制和状态更新均在本地完成。在设置过程中，您需要选择一个受支持的云服务提供商，它仅在需要时用于获取协议 V3 设备进行本地连接所需的 token 和 key。如果您已拥有这些凭据，可以手动输入并完全跳过云端。设置完成后，集成将仅与本地网络上的设备通信。

## 使用场景

- 当温度升高时自动启动 Midea 空调或热泵，待房间降温后自动停止，让房间保持舒适。
- 当窗户或门未关闭时关闭温控设备以节省能源，待房间重新封闭后再开启。
- 通过按计划运行 Midea 除湿机或加湿器，或根据其他传感器报告的湿度，将地下室或卧室的湿度维持在目标值。
- 将 Midea 风扇、灯具和浴室主控加入基于人体存在或时间的自动化中，让您走进房间前一切就绪。
- 跟踪滤网寿命、水箱水位和能耗等诊断数据，并在滤网需要清洁或水箱需要清空时收到通知。

## 支持的设备

Home Assistant 支持以下设备类型：

- **Air Box**（空气盒子）
- **Air Conditioner**（空调）
- **Air Purifier**（空气净化器）
- **Bathroom Master**（浴室主控）
- **Clothes Dryer**（干衣机）
- **Dehumidifier**（除湿机）
- **Dish Sterilizer**（餐具消毒柜）
- **Dishwasher**（洗碗机）
- **Electric Heater**（电暖器）
- **Electric Oven**（电烤箱）
- **Electric Pressure Cooker**（电压力锅）
- **Electric Rice Cooker**（电饭煲）
- **Electric Slow Cooker**（电炖锅）
- **Electric Water Heater**（电热水器）
- **Fan**（风扇）
- **Fresh Air Appliance**（新风设备）
- **Front Load Washer**（滚筒洗衣机）
- **Gas Stove**（燃气灶）
- **Gas Water Heater**（燃气热水器）
- **Heat Pump Water Heater**（热泵热水器）
- **Heat Pump Wi-Fi Controller**（热泵 Wi-Fi 控制器）
- **Heat Pump**（热泵）
- **Humidifier**（加湿器）
- **Integrated Ceiling Fan**（集成吊扇）
- **Light**（灯具）
- **MDV Wi-Fi Controller**（MDV Wi-Fi 控制器）
- **Microwave Oven**（微波炉）
- **Microwave Steam Oven**（微波蒸烤一体机）
- **Range Hood**（油烟机）
- **Refrigerator**（冰箱）
- **Sink Dishwasher**（水槽洗碗机）
- **Toaster**（烤面包机）
- **Toilet**（智能马桶）
- **Top Load Washer**（波轮洗衣机）
- **Water Drinking Appliance**（饮水设备）

:::warning
此集成要求设备使用协议 V1、V2 和 V3。
它基于 **API v1**，而部分新设备基于 **API v2**。
:::

## 配置

要将 Midea device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=midea)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=midea) 按钮。

- 搜索 **Midea** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

该集成提供自动发现和手动配置两种方式。

## 数据更新

当设备的所有主要功能发生变化时，集成会将更新推送到 Home Assistant。

## 支持的功能

**Midea** 集成 集成提供以下实体：

- 二进制传感器：门、人体移动、灰尘已满、盐、水箱已满等。
- 按钮（Button）
- 温控（Climate）
- 风扇（Fan）
- 加湿器（Humidifier）
- 灯（Light）
- 数字（Number）
- 选择（Select）
- 传感器（Sensor）：各种诊断传感器。
- 开关（Switch）
- 时间（Time）
- 热水器（Water heater）

## 示例

### 窗户或门打开时关闭温控

在窗户打开时对房间进行制热或制冷会浪费能源。使用此蓝图，当窗户或门打开时关闭 Midea 温控设备，待一切重新关闭后再开启。

### 房间过热时制冷

使用此蓝图，当温度传感器读数超过阈值时启动 Midea 空调制冷，待房间降温后停止。

## 已知限制

此集成要求设备使用协议 V1、V2 和 V3。
它基于 **API v1**，而部分新设备基于 **API v2**。

## 故障排除

### 设备无法设置

#### 现象

在设置过程中，Home Assistant 报告无法连接到设备。

#### 说明

Midea 设备通常一次只接受一个本地连接，且协议 V3 设备需要有效的 token 和 key。如果其他应用已连接到设备，或 token 和 key 缺失或不正确，设置将失败。

#### 解决方法

1. 关闭 Midea 手机应用或任何其他与设备进行本地通信的工具，然后重试。
2. 手动添加设备时，请确保 token 和 key 与从手机应用中获取的一致，并且协议版本正确。
3. 确认设备已通电，并且与 Home Assistant 处于同一网络中。

### 设备一段时间后变为不可用

#### 现象

之前正常工作的设备显示为不可用。

#### 说明

设备的 IP 地址很可能在 DHCP 租约续期后发生了变化。

#### 解决方法

1. 如果设备与 Home Assistant 在同一局域网（LAN）中，本地发现会在一分钟后自动找到新地址。请稍候，或从 [![Open **设置** > **设备与服务** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 中重新加载集成条目。
2. 如果设备位于独立的局域网中，发现广播无法到达它。请通过重新配置集成条目手动更新地址，并为设备分配 DHCP 租约保留或固定 IP 地址，以避免再次发生。

### 部分实体或功能缺失

#### 现象

设备已设置成功，但您期望的某些控件或传感器不可用。

#### 说明

创建的实体取决于设备类型、型号以及设备报告的功能。基于 API v2 的设备仅受部分支持。

#### 解决方法

1. 确保设置时输入的设备型号和子类型正确无误。
2. 查看[支持的设备列表](#supported-devices)，确认您的设备类型。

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

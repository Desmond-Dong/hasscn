---
title: Vegetronix VegeHub
ha_release: 2025.7
ha_domain: vegehub
related:
  - url: https://vegetronix.com/Products/ha/VG-HUB-RELAY/
  - title: VegeHub 产品页面
  - url: https://vegetronix.com/Products/VG-HUB-GEN2/QuickStart
  - title: VegeHub 快速入门指南
  - url: https://vegetronix.com/Products/VG-HUB-GEN2/Manual
  - title: VegeHub 用户手册
ha_integration_type: hub
ha_category:
  - Garden & plants
ha_iot_class: Local Push
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@thulrus'
ha_platforms:
  - sensor
  - switch
description: 有关如何将 VegeHub 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Vegetronix VegeHub

**[Vegetronix VegeHub](https://vegetronix.com/Products/ha/VG-HUB-RELAY/)** 是一款紧凑的联网设备，专为农业监测与控制而设计。它支持多种环境传感器——包括*土壤湿度、土壤温度、光照等*——适用于园艺、景观绿化和精准农业。除了监测之外，VegeHub 还可以控制执行器，例如*继电器、水泵或水阀*，从而实现灌溉和其他系统的自动化。此集成允许 Home Assistant 从 VegeHub 设备接收实时数据，并可选择性地控制已连接的输出。

VegeHub 提供[标准配置](https://vegetronix.com/Products/ha/VG-HUB-RELAY/)以及[喷灌控制变体](https://vegetronix.com/Products/ha/VG-SPRINKLER-4L/)。两者均受此集成支持。

目前 Home Assistant 中支持以下平台：

- 传感器（sensor）：从 VegeHub 传感器通道收集数据。
- 开关（switch）：显示执行器状态并允许您进行控制。

## 支持的设备

- [基于传感器的 WiFi 控制器](https://vegetronix.com/Products/ha/VG-HUB-RELAY/) - 固件 4.0 或更高版本 - 所有变体
- [基于传感器的 WiFi 数据记录器](https://vegetronix.com/Products/ha/VG-HUB/) - 固件 4.0 或更高版本 - 所有变体
- [基于传感器的 WiFi 喷灌阀门控制器](https://vegetronix.com/Products/ha/VG-SPRINKLER-4L/) - 固件 4.0 或更高版本 - 所有变体

## 前提条件

VegeHub 可以*无需*额外的应用程序或云账户即可连接到 Wi-Fi。通电后，VegeHub 会创建一个名为 "Vege_XX_XX" 的 Wi-Fi 接入点，其中 XX 因设备而异。请使用手机、平板电脑或其他类似设备连接到此网络。连接该接入点的默认密码为 `vegetronix`。您可以（并且应该）在 Wi-Fi 设置中更改此密码。

连接到网络后，您的设备应会自动引导您登录该网络。按照提示进入 VegeHub 的 Wi-Fi 设置页面，您可以在其中扫描可用网络、输入您的 Wi-Fi 网络凭据、更改设备名称以及更改接入点密码。

:::important
更改默认接入点密码至关重要。否则，任何人都可以轻松访问您的 VegeHub，并可能危及您的 Wi-Fi 网络凭据。
:::

选择 **Apply**（应用），您的 VegeHub 将重置其网络连接，并尝试使用您输入的凭据进行连接。

### 连接到 Home Assistant

Home Assistant 会在您的网络中监测 VegeHub 设备。一旦您的 VegeHub 连接到与 Home Assistant 相同的网络，它应会被自动检测到。前往 Home Assistant 中的 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，您应该会在 **Discovered**（已发现）设备下看到您的 VegeHub。

:::important
VegeHub 设备依赖于您的 Home Assistant 实例保持相同的 IP 地址。如果您的 Home Assistant 设备更改了其 IP 地址，VegeHub 将无法继续发送更新，直到您使用新的 IP 地址更新其配置。

为避免出现问题，建议为您的 Home Assistant 设备在网络中分配静态 IP 地址或 DHCP 保留。如果您更改了 Home Assistant 设备的 IP 地址，请记得更新 VegeHub 的配置，以便它能够继续发送更新。
:::

我们建议通过 Home Assistant 的自动检测来添加设备，但如有需要，您也可以手动添加设备。

## 配置

要将 Vegetronix VegeHub hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=vegehub)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=vegehub) 按钮。

- 搜索 **Vegetronix VegeHub** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`IP address`**：您的 VegeHub 的 IP 地址。不支持主机名。当 Home Assistant 在您的网络上发现了 VegeHub 时，此字段不会显示。

### 设备设置

要打开 VegeHub 设置页面，请前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，选择 VegeHub 设备卡片，然后在 **Device info**（设备信息）下选择 **Visit**（访问）。

## 电源管理

VegeHub 有两种电源模式：

- 电池模式（默认）：设备在五分钟不活动后进入休眠
- 电源适配器模式：设备始终保持活动状态

在电源适配器模式下，设备将消耗显著更多的电量，因此在使用电池供电时不应使用此模式，否则电池将很快耗尽。

要更改电源模式，请访问 [Hub 的设置界面](#device-settings)，进入 **Settings**（设置）页面，并将 **Power source**（电源）更改为 **Power adapter**（电源适配器）。

## 故障排除

### 设备无响应

如果设备无响应，请使用以下方法之一将其唤醒：

- 按下电路板上的按钮。
- 断开并重新连接电源。

### 设置失败

  - 确保 VegeHub 处于唤醒状态（参见设备唤醒部分）

### [Hub 的设置界面](#device-settings)无法访问

  - 确保 VegeHub 处于唤醒状态（参见设备唤醒部分）。

### 执行器无响应

  - 确保 VegeHub 处于唤醒状态（参见设备唤醒部分）。
  - 考虑切换到[电源适配器模式](#power-management)以获得稳定的响应。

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

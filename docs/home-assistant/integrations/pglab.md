---
title: PG LAB Electronics
ha_release: 2025.3
ha_domain: pglab
ha_integration_type: hub
ha_category:
  - Plugs & switches
  - Blinds & curtains
ha_iot_class: Local Push
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@pglab-electronics'
ha_platforms:
  - cover
  - sensor
  - switch
description: 如何将 PG LAB Electronics 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# PG LAB Electronics

**PG LAB Electronics** 集成 允许您在 Home Assistant 中控制 [PG LAB Electronics](https://www.pglab.dev/) 设备。

## 支持的设备

- [E-BOARD](https://www.pglab.dev/shop/p/e-board)：通过本地局域网连接来对接 I2C 设备的控制板。
- [E-RELAY](https://www.pglab.dev/shop/p/e-relay)：通过 I2C 连接控制的 8 通道继电器板。
- [E-SWITCH]：即将推出

每个 E-BOARD 设备最多可以连接 8 块 E-RELAY 板。E-BOARD 最多可以控制 64 个继电器、32 个卷帘，或两者的混合配置。

## 前提条件

- 已在 Home Assistant 中设置好 MQTT broker 和 [MQTT 集成](/home-assistant/integrations/mqtt/)。
- PG LAB Electronics 设备的 MQTT 设置已配置为与 MQTT broker 通信。

设备连接到您的 MQTT broker 后，应会被 Home Assistant 自动发现。请添加 PG LAB Electronics 集成。

### 设备配置

按照以下步骤配置每台 PG LAB Electronics 设备：

1. 给设备通电，并将其连接到您的本地网络。
2. 从路由器获取设备的 IP 地址（例如：192.168.1.7）。
3. 使用网页浏览器连接到设备内置的 web 服务器（**不要**使用 'https://...'，而是连接到 'http://192.168.1.7'）。
4. 更改默认设备名称。使用唯一且有意义的名称，例如 E_Board_Office 或 E_Board_Garden。
    - **注意：** 每台设备**必须**拥有唯一的名称。
5. 设置 MQTT broker 的地址、端口号、用户名和密码。
6. 保存配置并重启设备。

## 配置

要将 PG LAB Electronics hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=pglab)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=pglab) 按钮。

- 搜索 **PG LAB Electronics** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 支持的功能

支持 PG LAB Electronics 的继电器、传感器和开关。

- PG LAB 继电器将作为 Home Assistant 的 `switch` 实体添加。
- PG LAB 卷帘将作为 Home Assistant 的 `cover` 实体添加。
- PG LAB 传感器将作为 Home Assistant 的 `sensor` 实体添加。
- 该集成还会创建诊断状态传感器，包含设备的不同信息。

## 移除集成

此集成遵循标准的集成移除流程，无需额外的步骤。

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

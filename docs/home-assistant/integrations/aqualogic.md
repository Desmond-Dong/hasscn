---
title: AquaLogic
ha_release: 0.80
ha_domain: aqualogic
ha_integration_type: hub
ha_category:
  - Pools & spas
ha_iot_class: Local Push
ha_config_flow: true
ha_platforms:
  - sensor
  - switch
description: 如何在 Home Assistant 中集成 AquaLogic 控制器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# AquaLogic

**AquaLogic** 集成 提供与 Hayward/Goldline AquaLogic/ProLogic 泳池控制器的连接。请注意，需要将 RS-485 转以太网适配器连接到泳池控制器。

## 配置

要将 AquaLogic hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=aqualogic)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=aqualogic) 按钮。

- 搜索 **AquaLogic** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

### 配置参数

- **`Host`**：AquaLogic 控制器的主机名或 IP 地址。例如，`192. 168.1.50`。
- **`Port`**：用于连接 AquaLogic 控制器的 TCP 端口。例如，`8899`。

## 支持的功能

### 传感器

AquaLogic 集成提供以下传感器。

:::note
并非所有 AquaLogic 控制器/设置都会向所有传感器提供数据。
:::

- **Air Temperature（空气温度）**
  - **描述**：空气温度。
- **Pool Temperature（泳池温度）**
  - **描述**：泳池温度。
- **Spa Temperature（水疗池温度）**
  - **描述**：水疗池温度。
- **Pool Chlorinator（泳池加氯器）**
  - **描述**：泳池加氯器设置。
- **Spa Chlorinator（水疗池加氯器）**
  - **描述**：水疗池加氯器设置。
- **Salt Level（盐度）**
  - **描述**：当前盐度。
- **Pump Speed（水泵速度）**
  - **描述**：当前水泵速度（仅限 Hayward VS 水泵）。
- **Pump Power（水泵功率）**
  - **描述**：当前水泵功耗（仅限 Hayward VS 水泵）。
- **Status（状态）**
  - **描述**：当前系统状态。

### 开关

AquaLogic 集成提供以下开关。

:::note
并非所有 AquaLogic 控制器/设置都使用/支持所有开关。
:::

- **Filter（过滤器）**
  - **描述**：控制过滤泵。
- **Filter Low Speed（过滤器低速）**
  - **描述**：控制过滤泵的低速模式（仅限多速水泵）。
- **Lights（灯光）**
  - **描述**：控制 Lights 继电器。
- **Aux 1**
  - **描述**：控制 Aux 1 继电器。
- **Aux 2**
  - **描述**：控制 Aux 2 继电器。
- **Aux 3**
  - **描述**：控制 Aux 3 继电器。
- **Aux 4**
  - **描述**：控制 Aux 4 继电器。
- **Aux 5**
  - **描述**：控制 Aux 5 继电器。
- **Aux 6**
  - **描述**：控制 Aux 6 继电器。
- **Aux 7**
  - **描述**：控制 Aux 7 继电器。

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

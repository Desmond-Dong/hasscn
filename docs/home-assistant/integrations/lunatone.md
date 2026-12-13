---
title: Lunatone
ha_release: 2025.11
ha_domain: lunatone
ha_integration_type: hub
ha_category:
  - Lighting systems
  - Building automation
ha_iot_class: Local Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@MoonDevLT'
ha_platforms:
  - binary_sensor
  - diagnostics
  - light
  - sensor
description: 有关如何将 Lunatone REST API 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Lunatone

**Lunatone** 集成 用于与提供 REST API 的 [Lunatone](https://www.lunatone.com) 设备进行集成。这使您可以在 Home Assistant 中使用通过您的设备连接到 DALI 总线的灯具和传感器。

## 支持的设备

目前支持以下设备：

- [DALI-2 IoT Gateway](https://www.lunatone.com/produkt/dali-2-iot-gateway/)
- [DALI-2 IoT4 Gateway](https://www.lunatone.com/produkt/dali-2-iot4-gateway/)
- [DALI-2 Display 4''](https://www.lunatone.com/produkt/dali-2-display-4/)
- [DALI-2 Display 7''](https://www.lunatone.com/produkt/dali-2-display-7/)

:::important
Home Assistant 自动发现需要设备固件版本 1.17.1 或更高版本。手动设置支持设备固件版本 1.14.1 或更高版本。
:::

## 前提条件

在设置 Lunatone 集成之前，请确保您已具备：

1. 网关设备已通电并连接到您的网络。
2. 您设备的 IP 地址或主机名。

## 配置

要将 Lunatone hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=lunatone)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=lunatone) 按钮。

- 搜索 **Lunatone** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`URL`**：您的网关设备的 URL。例如：`http://10.0.0.131`

## 支持的功能

### 实体（entity）

Lunatone 集成提供以下实体。

#### 二进制传感器（binary sensor）

- **DALI 扫描**
  - **描述**：显示是否正在运行 DALI 扫描。
  - **可用设备**：全部

#### 灯（light）

- **亮度**
  - **描述**：控制灯的亮度
  - **可用设备**：全部

- **色温**
  - **描述**：控制灯的色温
  - **可用设备**：固件版本 1.17.0 或更高版本的设备

- **RGB 颜色**
  - **描述**：控制灯的 RGB 颜色
  - **可用设备**：固件版本 1.17.0 或更高版本的设备

- **RGBW 颜色**
  - **描述**：控制灯的 RGBW 颜色
  - **可用设备**：固件版本 1.17.0 或更高版本的设备

#### 传感器（sensor）

以下传感器实体可从您的 Lunatone 网关及所连接的 DALI 设备获取。

- **空气质量指数**
  - **描述**：显示所连接传感器设备报告的整体空气质量指数。
  - **可用设备**：除 DALI-2 Display 4'' 基础版以外的所有设备

- **二氧化碳**
  - **描述**：显示测得的二氧化碳浓度。
  - **可用设备**：除 DALI-2 Display 4'' 基础版以外的所有设备

- **DALI 线路状态**
  - **描述**：显示每条 DALI 线路的状态。可能的状态：`OK`、`Low bus power`、`Bus power failure`、`Charging`、`Not reachable`。
  - **可用设备**：全部

- **湿度**
  - **描述**：显示测得的相对湿度。
  - **可用设备**：除 DALI-2 Display 4'' 基础版以外的所有设备

- **照度**
  - **描述**：显示测得的环境光照水平。
  - **可用设备**：除 DALI-2 Display 4'' 基础版以外的所有设备

- **气压**
  - **描述**：显示测得的气压。
  - **可用设备**：除 DALI-2 Display 4'' 基础版以外的所有设备

- **温度**
  - **描述**：显示测得的温度。
  - **可用设备**：除 DALI-2 Display 4'' 基础版以外的所有设备

- **挥发性有机化合物**
  - **描述**：显示测得的挥发性有机化合物水平。
  - **可用设备**：除 DALI-2 Display 4'' 基础版以外的所有设备

## 移除集成

此集成遵循标准的集成移除流程，无需执行任何额外步骤。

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

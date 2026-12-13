---
title: Tilt Pi
ha_release: 2025.7
ha_domain: tilt_pi
related:
  - url: https://tilthydrometer.com/collections/tilt-pi
  - title: Tilt Pi 产品页面
ha_integration_type: hub
ha_category:
  - Cooking
ha_iot_class: Local Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@michaelheyman'
ha_platforms:
  - sensor
description: 配置 Tilt Pi 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Tilt Pi

**Tilt Pi** 集成 集成允许您将 Tilt Pi 连接到 Home Assistant，以自动发现 Tilt Hydrometer 设备。

Tilt Pi 是一款基于 Raspberry Pi 的设备，可以从 Tilt Hydrometer 读取数据并通过网络进行广播。Tilt Pi 可用于监测啤酒、葡萄酒、苹果酒及其他饮品的发酵过程。

Tilt Pi 的优势在于，它可以放置在比 Tilt Hydrometer 本身信号接收更好的位置，从而实现更可靠的数据采集。

:::note
如果您只有 Tilt Hydrometer 而没有 Tilt Pi，请考虑使用 [Tilt Hydrometer 集成](/home-assistant/integrations/tilt_ble)。
:::

## 前提条件

1. 拥有一台安装了 Tilt Pi 软件的 Raspberry Pi。
2. 在 Tilt Pi 的信号范围内放置一个 Tilt Hydrometer。
3. 知道 Tilt Pi 的 IP 地址或主机名。

## 配置

要将 Tilt Pi hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tilt_pi)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tilt_pi) 按钮。

- 搜索 **Tilt Pi** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：Tilt Pi 的主机名或 IP 地址。
- **`Port`**：Tilt Pi 的端口。默认端口为 1880。

## 支持的功能

### 实体

添加集成后，您可以将 Tilt Pi 设备添加到 Home Assistant 中。如果找到了 Tilt Pi，并且其信号范围内有 Tilt Hydrometer，则会为每个 Tilt Hydrometer 创建实体。

然后，您可以在自动化、脚本、仪表盘和其他集成中使用这些实体。

#### 传感器

- **Tilt Hydrometer 温度**
  - **描述**：Tilt Hydrometer 的当前温度。
  - **实体名称**：`tilt_<tilt-pi-color>_temperature`

- **Tilt Hydrometer 比重**
  - **描述**：Tilt Hydrometer 的当前比重。
  - **实体名称**：`tilt_<tilt-pi-color>_gravity`

## 数据更新

Tilt Pi 集成每 60 秒轮询一次 Tilt Pi 以获取数据。此间隔目前不可配置。

## 支持的设备

以下设备已知可被该集成支持：

- [Tilt™ Pi v2 Bookworm May24](https://tilthydrometer.com/collections/tilt-pi/products/tilt-pi-v2-bookworm-may24-raspberry-pi-sd-card-image-download)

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

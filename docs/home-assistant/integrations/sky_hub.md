---
title: Sky Hub
ha_release: 0.37
ha_domain: sky_hub
ha_integration_type: hub
ha_category:
  - Network presence
  - Routers & network
ha_iot_class: Local Polling
ha_config_flow: true
ha_platforms:
  - device_tracker
description: 将 Sky Hub 路由器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Sky Hub

**Sky Hub** 集成 集成通过查看连接到 [Sky Hub 路由器](https://www.sky.com/shop/broadband-talk/sky-hub/) 的设备来提供在线检测（presence detection）。

## 配置

要将 Sky Hub hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sky_hub)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sky_hub) 按钮。

- 搜索 **Sky Hub** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：路由器的主机名或 IP 地址，例如 `192.168.1.254`。

## 支持的功能

对于发现的每台连接到路由器的设备，该集成都会创建一个 设备跟踪器 实体，用于显示该设备是在家还是离开。每个实体还会公开设备的主机名和 MAC 地址。

设备跟踪器实体默认处于[禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)，除非其 MAC 地址与 Home Assistant 已知的设备匹配。请启用您想要用于在线检测的实体。

有关如何配置要跟踪的人员的说明，请参阅[设备跟踪器集成页面](/home-assistant/integrations/device_tracker/)。

## 数据更新

该集成每 30 秒轮询一次 Sky Hub 路由器。

## 故障排除

<details>
<summary>某些设备跟踪器缺失或不再更新</summary>

### 症状："Remove leftover known devices for Sky Hub"

Home Assistant 显示一个标题为 **Remove leftover known devices for Sky Hub** 的修复问题，并且该集成创建的部分设备跟踪器缺失或已停止更新。

#### 描述

该集成的早期版本将跟踪的设备存储在 `known_devices.yaml` 文件中。虽然该集成现在直接创建自己的实体，但该文件中遗留的条目仍保留相同的实体 ID。因此，Home Assistant 在启动时会丢弃这些新实体。

#### 解决方法

1. 打开位于 Home Assistant 配置目录中的 `known_devices.yaml` 文件（与您的 `configuration.yaml` 文件位于同一目录）。
2. 删除修复问题中列出的特定条目。
3. 重启 Home Assistant。

</details>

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

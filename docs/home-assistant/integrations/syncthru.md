---
title: Samsung SyncThru Printer
ha_release: 0.66
ha_domain: syncthru
ha_integration_type: device
ha_category:
  - Printers
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@nielstron'
ha_platforms:
  - binary_sensor
  - diagnostics
  - sensor
description: 关于如何在 Home Assistant 中集成提供 SyncThru 的三星打印机的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Samsung SyncThru Printer

**Samsung SyncThru Printer** 集成 允许 Home Assistant 从本地三星打印机读取当前数据。

根据设备能力，如果支持，将创建以下独立的传感器：

- 打印机是否在线
- 打印机是否处于错误状态
- 黑色、青色、品红色和黄色碳粉余量
- 黑色、青色、品红色和黄色硒鼓状态
- 第一至第五进纸托盘状态
- 第一至第六出纸托盘状态

要使设备能够被自动发现，必须启用 SSPD / UPnP（在网络设置中）。

## 配置

要将 Samsung SyncThru Printer device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=syncthru)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=syncthru) 按钮。

- 搜索 **Samsung SyncThru Printer** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Web interface URL`**：打印机网页界面的地址，例如 `http://192.168.1.10`。如果省略 `http://` 或 `https://`，集成将使用 `http://`。
- **`Name`**：可选。打印机在 Home Assistant 中的名称。如果留空，集成将使用 `Samsung` 加上打印机型号。

## 数据更新

该集成每 30 秒轮询一次打印机。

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

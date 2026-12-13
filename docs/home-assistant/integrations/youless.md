---
title: YouLess
ha_release: 2021.8
ha_domain: youless
ha_integration_type: device
ha_category:
  - Meters & monitoring
  - Meters & leak detection
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@gjong'
ha_platforms:
  - sensor
description: 将您的 YouLess 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# YouLess

Home Assistant 的 **YouLess** 集成 允许您读取由 [YouLess](https://www.youless.nl/home.html) 创建的传感器的电表数值。

该 集成 已针对以下 YouLess 设备进行测试和验证：

- LS110
- 运行 PVOutput 固件的 LS120
- 运行 Enologic 固件的 LS120

## 配置

要将 YouLess device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=youless)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=youless) 按钮。

- 搜索 **YouLess** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

该 集成 将创建以下传感器供您显示：

- 当前用电功率
- 燃气表
- 水表
- 当前电表数值（包括高峰和低谷）
- 输出电表数值，用于太阳能发电

## 更改设备的 IP 地址

该 集成 会存储您在设置时输入的主机名或 IP 地址，并且当设备获得不同的 IP 地址时不会自动更新：它没有重新配置选项，也不会在网络中发现设备。要使用新地址，请按照下述方法移除该集成条目，然后使用新地址重新添加该集成。传感器会保留其实体 ID，因为它们的唯一 ID 基于设备的 MAC 地址而非其网络地址。

为避免此问题，请在路由器中通过 DHCP 保留为 YouLess 设备分配固定的 IP 地址，或者在设置集成时输入其主机名而不是 IP 地址。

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

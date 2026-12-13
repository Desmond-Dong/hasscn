---
title: Leviton Decora Wi-Fi
ha_release: 0.51
ha_domain: decora_wifi
ha_integration_type: hub
ha_category:
  - Plugs & switches
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_platforms:
  - light
description: 在 Home Assistant 中设置 Leviton Decora Smart Wi-Fi 开关/调光器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Leviton Decora Wi-Fi

**Leviton Decora Wi-Fi** 集成 集成通过 MyLeviton API 将您的 [Leviton Decora Smart Wi-Fi](https://leviton.com/products/residential/smart-home/smart-switches) 调光器和开关连接到 Home Assistant。

## 支持的设备

以下设备已知可与该集成配合使用：

- [DW6HD1-BZ](https://leviton.com/products/dw6hd-1bz)（Decora Smart Wi-Fi 600W 调光器）
- [DW15P-1BW](https://leviton.com/products/dw15p-1bw)（Decora Smart Wi-Fi 插座）
- [DW15S-1BZ](https://leviton.com/products/dw15s-1bz)（Decora Smart Wi-Fi 15A 开关）
- [D215S-2RW](https://store.leviton.com/products/decora-smart-wi-fi-switch-2nd-gen-d215s-2rw)（Decora Smart Wi-Fi 15A 开关 - 第二代）
- [DN15S-1BW](https://leviton.com/products/dn15s-1bw)（Decora Smart 无零线开关），需通过 [MLWSB-1BW](https://leviton.com/products/mlwsb-1bw)（用于无零线开关和调光器的 Decora Smart Wi-Fi 桥接器）
- [D2MSD-1BW](https://leviton.com/products/d2msd-1bw)（Decora Smart 运动感应调光开关，Wi-Fi 第二代）

## 配置

要将 Leviton Decora Wi-Fi hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=decora_wifi)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=decora_wifi) 按钮。

- 搜索 **Leviton Decora Wi-Fi** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Username`**：您的 My Leviton 应用程序电子邮件地址。
- **`Password`**：您的 My Leviton 应用程序密码。

## 移除集成

该集成遵循标准的集成移除流程。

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

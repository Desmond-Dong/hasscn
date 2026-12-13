---
title: Wolf SmartSet Service
ha_release: 0.114
ha_domain: wolflink
ha_integration_type: hub
ha_category:
  - Thermostats & heating
  - Heat pumps & air conditioning
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@adamkrol93'
  - '@EnjoyingM'
ha_platforms:
  - sensor
description: 有关如何在 Home Assistant 中集成 Wolf Smart-Set 云的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Wolf SmartSet Service

**Wolf SmartSet Service** 集成 集成使用 [Wolf Smart-Set](https://www.wolf-smartset.com/) 网络服务作为数据源，获取您的 Wolf 供暖、热泵和太阳能热系统的状态。

该 集成 集成可以收集各种 Wolf 设备的信息，例如温度、压力和系统状态，包括燃气加热器、热泵和太阳能热系统。

请注意，要将您的 Wolf 设备与 Home Assistant 集成，您需要将 Wolf ISM7 或 Wolf Link Home 设备连接到您的供暖或能源系统。

该 集成 集成根据您的设备所暴露的参数获取所有数据。

## 已测试的设备

- 连接到 FGB-28 设备的 Wolf Link Home Pro
- 连接到 COB-20 设备的 Wolf ISM7e / Link Pro
- 连接到 CGB-2-14 设备的 Wolf ISM7（HW v1.0，SW v2.10.47）
- 连接到 CGB-2 设备（燃气加热器）的 Wolf ISM7 / Link Home

## 配置

要将 Wolf SmartSet Service hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=wolflink)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=wolflink) 按钮。

- 搜索 **Wolf SmartSet Service** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Username`**：您的 Wolf SmartSet 账户的用户名。
- **`Password`**：您的 Wolf SmartSet 账户的密码。

## 数据更新

该集成 轮询 每 60 秒轮询一次 Wolf Smart-Set 网络服务。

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

---
title: openSenseMap
ha_release: 0.85
ha_domain: opensensemap
ha_integration_type: service
ha_category:
  - Air quality & pollen
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@AlCalzone'
ha_platforms:
  - air_quality
  - sensor
description: 在 Home Assistant 中设置 openSenseMap 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# openSenseMap

**openSenseMap** 集成 集成会查询 [openSenseMap.org](https://opensensemap.org/) 的开放数据 API，以监测传感器站发布的测量数据。

## 设置

要查找站点（station）的 ID，请在 [openSenseMap](https://opensensemap.org/) 上打开该站点，并复制 URL 的最后一段——例如，[https://opensensemap.org/explore/5b450e565dc1ec001bf7cd1d](https://opensensemap.org/explore/5b450e565dc1ec001bf7cd1d) 中的 `5b450e565dc1ec001bf7cd1d`。

## 配置

要将 openSenseMap service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=opensensemap)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=opensensemap) 按钮。

- 搜索 **openSenseMap** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Station ID`**：要监测的 openSenseMap 站点的 ID。

## 传感器

系统会为该站点报告的以下每项测量数据创建一个传感器实体（entity）：

- **PM1**：粒径小于 1 µm 的颗粒物（µg/m³）
- **PM2.5**：粒径小于 2.5 µm 的颗粒物（µg/m³）
- **PM10**：粒径小于 10 µm 的颗粒物（µg/m³）
- **温度**
- **湿度**（%）
- **大气压**
- **照度**（lx）
- **风速**
- **风向**（°）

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

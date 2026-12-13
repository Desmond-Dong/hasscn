---
title: Launch Library
ha_release: 0.83
ha_domain: launch_library
ha_integration_type: service
ha_category:
  - News & social media
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@ludeeus'
  - '@DurgNomis-drol'
ha_platforms:
  - diagnostics
  - sensor
description: 在 Home Assistant 中集成太空发射信息的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Launch Library

**Launch Library** 集成 集成提供即将进行的太空飞行的信息，包括下一次计划中的火箭发射、下一次 SpaceX Starship 发射，以及下一个 SpaceX Starship 事件。

您可以用它在仪表盘上关注下一次发射、在发射即将发生时收到通知，或通过媒体播放器播报即将进行的发射。

数据来自 The Space Devs 的 [Launch Library 2 API](https://thespacedevs.com/llapi)。

## 前提条件

没有前提条件。该集成使用公开的数据源，因此您无需账户或 API 密钥。

## 配置

要将 Launch Library service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=launch_library)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=launch_library) 按钮。

- 搜索 **Launch Library** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

此集成只能添加一次。它提供的是全球下一次发射的信息，而不是针对特定地点或提供商的信息。

## 支持的功能

该集成会创建以下 传感器 实体：

- **Next launch（下一次发射）**：下一次即将进行的火箭发射的名称。附加属性显示发射提供商、发射台、设施以及提供商的国家代码。
- **Launch time（发射时间）**：下一次发射的计划日期和时间。附加属性显示发射窗口的开始和结束时间。
- **Launch probability（发射概率）**：发射发生的估计概率，以百分比表示。当提供商未提供概率时，此项不可用。
- **Launch status（发射状态）**：下一次发射的当前状态，例如是否已确认、暂停或正在飞行中。附加属性在存在时显示暂停原因。
- **Launch mission（发射任务）**：下一次发射的任务名称。附加属性显示任务类型、目标轨道以及任务描述。
- **Next Starship launch（下一次 Starship 发射）**：下一次 SpaceX Starship 发射的计划日期和时间。附加属性显示任务标题、状态、目标轨道和描述。
- **Next Starship event（下一个 Starship 事件）**：下一个 SpaceX Starship 事件的计划日期和时间。附加属性显示事件标题、地点、直播链接和描述。

## 数据更新

该集成每小时 轮询 一次 Launch Library 2 API 以获取最新信息。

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

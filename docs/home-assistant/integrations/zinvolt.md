---
title: Zinvolt
ha_release: 2026.3
ha_domain: zinvolt
ha_integration_type: hub
ha_category:
  - Solar & batteries
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@joostlek'
ha_platforms:
  - binary_sensor
  - diagnostics
  - number
  - select
  - sensor
description: 将 Zinvolt 电池与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Zinvolt

**Zinvolt** 集成 允许您在 Home Assistant 中监控您的 [Zinvolt](https://zinvolt.com/) 电池。

## 前提条件

- 一个已迁移的 Zinvolt 账户

## 配置

要将 Zinvolt hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=zinvolt)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=zinvolt) 按钮。

- 搜索 **Zinvolt** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Email`**：您的 Zinvolt 账户的电子邮箱
- **`Password`**：您的 Zinvolt 账户的密码

## 支持的功能

### 实体

**Zinvolt** 集成提供以下实体。

#### 二进制传感器

- **已连接电网**：电池是否已连接到电网。

#### 数字（number）

- **最低充电电量**：电池的最低充电电量（百分比）。
- **最高充电电量**：电池的最高充电电量（百分比）。
- **待机时间**：电池在自动关机前保持不活动的时间（分钟）。
- **最大输出**：电池的最大输出功率（瓦）。
- **最大充电功率**：电池的最大充电功率（瓦）。

#### 选择（select）

- **模式**：电池的当前模式。

#### 传感器

- **充电状态**：电池当前的充电状态（百分比）。

## 数据更新

该集成每 30 秒轮询一次 Zinvolt 服务器以更新传感器数据。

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

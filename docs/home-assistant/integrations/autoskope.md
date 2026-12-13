---
title: Autoskope
ha_release: 2026.4
ha_domain: autoskope
ha_integration_type: hub
ha_category:
  - Trackers
  - Cars & EVs
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@mcisk'
ha_platforms:
  - device_tracker
description: 如何将 Autoskope 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Autoskope

**Autoskope** 集成 允许您将 [Autoskope](https://autoskope.de) 车辆追踪设备与 Home Assistant 集成。Autoskope 为车辆和其他资产提供 GPS 追踪设备和云服务，提供基于 GPS 的车辆位置追踪。

## 支持的设备

此集成适用于 Autoskope 提供的所有硬件设备。

## 前提条件

您需要一个有效的 Autoskope 账户，并且至少在 [Autoskope 网页门户](https://portal.autoskope.de) 中注册了一辆车。

## 配置

要将 Autoskope hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=autoskope)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=autoskope) 按钮。

- 搜索 **Autoskope** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Username`**：您的 Autoskope 账户用户名。
- **`Password`**：您的 Autoskope 账户密码。
- **`Host`**：Autoskope API 服务器的 URL。对于大多数用户，默认值 `https://portal.autoskope.de` 是正确的。

## 支持的功能

### 实体

**Autoskope** 集成为您账户中注册的每辆车提供以下实体。

#### 设备追踪器

为每辆车创建一个设备追踪器实体。它追踪车辆的当前位置，并报告其所在的地理位置区域（zone）（`home`、`not_home` 或自定义区域名称）。如果没有可用的位置数据，状态为 `unavailable`。

提供以下属性：

- **source_type**：位置数据的来源（例如 `gps`）。
- **latitude**：车辆的纬度坐标。
- **longitude**：车辆的经度坐标。
- **gps_accuracy**：GPS 信号的估计精度（米）。

## 示例

### 车辆到家时通知

```yaml
alias: "Notify when vehicle arrives home"
triggers:
  - trigger: state
    entity_id: device_tracker.my_vehicle
    to: "home"
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: "The vehicle has arrived home."
```

## 数据更新

**Autoskope** 集成每 60 秒轮询一次 Autoskope API，以获取所有已注册车辆的最新位置和状态数据。

## 已知限制

由于 60 秒的轮询间隔，位置或状态的变化最多可能延迟 60 秒才会反映在 Home Assistant 中。

## 故障排除

### 设置期间连接失败

请确保 **Host** URL 正确。对于大多数用户，默认值 `https://portal.autoskope.de` 是正确的。同时请验证您的用户名和密码，并确认您的 Home Assistant 实例可以访问 Autoskope 主机（无防火墙或 DNS 问题）。

### 车辆未显示

请登录 Autoskope 网页门户或应用程序，确认车辆已正确注册、处于活动状态，并且与您用于设置集成的账户相关联。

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

与已从您的 Autoskope 账户中移除的车辆相关联的实体和设备，将在下一个更新周期中自动从 Home Assistant 中移除。

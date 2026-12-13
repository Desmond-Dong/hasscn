---
title: PAJ GPS
ha_release: 2026.6
ha_domain: paj_gps
ha_integration_type: hub
ha_category:
  - Trackers
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@skipperro'
ha_platforms:
  - device_tracker
  - sensor
description: 将 PAJ GPS 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# PAJ GPS

**PAJ GPS** 集成 允许您将来自 <www.paj-gps.de> 的 PAJ GPS 设备接入您的 Home Assistant。

它提供实体（entity）用于追踪 PAJ GPS 设备的位置、监控其速度，以及检查电池供电设备的电池电量。

## 可能的使用场景

- 在 Home Assistant 的地图上追踪您的 PAJ GPS 设备的位置。
- 根据 PAJ GPS 设备的位置或状态创建自动化（例如，当汽车靠近时打开车库门）。
- 当设备电量不足时收到通知，以便在设备离线前为其充电。

## 支持的设备

所有与 PAJ GPS 云平台（<www.v2.finder-portal.com>）兼容的 PAJ GPS 设备都应能与此集成配合使用。
该集成使用 PAJ GPS 提供的官方 API，因此应与该 API 支持的所有设备兼容。
如果您在使用 PAJ GPS 设备时遇到任何问题，请报告。

## 前提条件

- 要使用此集成，您需要在 <www.v2.finder-portal.com> 上拥有一个账户，并且您的设备必须已正确配置并连接到该平台。
- 然后，您使用登录 <www.v2.finder-portal.com> 时相同的凭据对该集成进行身份验证。这些数据仅保存在您的 Home Assistant 中，用于生成 API 令牌。

## 配置

要将 PAJ GPS hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=paj_gps)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=paj_gps) 按钮。

- 搜索 **PAJ GPS** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Email`**：用于登录 <www.v2.finder-portal.com> 的电子邮件地址。
- **`Password`**：用于登录 <www.v2.finder-portal.com> 的密码。

## 支持的功能

PAJ GPS 集成提供以下实体。

### 设备追踪器

PAJ GPS 集成 将追踪您账户中注册的每台设备的位置。该集成为您的 PAJ GPS 设备提供实时 GPS 坐标（纬度和经度）。

### 传感器

- **速度**
  - **描述**：PAJ GPS 设备的当前速度（单位：km/h），由 GPS 模块报告。
- **电池电量**
  - **描述**：内置电池的 PAJ GPS 设备的剩余电量（0–100%）。由车辆电气系统供电的设备（如 OBD、USB 或硬接线追踪器）通常没有此传感器。
- **电压**
  - **描述**：PAJ GPS 设备电压传感器报告的电压，以伏特显示。

## 示例

使用自动化在装有 PAJ GPS 设备的汽车靠近时打开车库门：

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Open garage door for the car"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.car_tracker
      options:
        zone: zone.home
  actions:
    - action: button.press
      target:
        entity_id: button.garage_door_open
```

</details>

当设备电量低于 25% 时发送通知：

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when PAJ GPS battery is low"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.my_tracker_battery
      below: 25
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_phone
      data:
        title: "Tracker battery low"
        message: "Please recharge your tracker soon."
```

</details>

## 数据更新

- 位置更新并非实时，取决于轮询间隔，因此接收设备位置或状态的更新可能会有轻微延迟（最多 30 秒）。

## 已知限制

- 该集成依赖 PAJ GPS 云 API，因此如果 API 或您的互联网连接出现问题，集成可能无法正常工作。
- PAJ GPS 设备也依赖 GPS 和蜂窝信号，因此如果设备处于信号较差的区域，位置更新可能不准确或延迟。
- 目前不支持 PAJ GPS 平台的警报，例如 SOS/紧急按钮、进入/离开地理围栏、移动和速度警报。
- 目前不支持 PAJ GPS 平台上提供的车队管理功能，例如行车日志。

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

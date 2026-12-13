---
title: Ituran
ha_release: 2025.1
ha_domain: ituran
ha_integration_type: hub
ha_category:
  - Cars & EVs
  - Trackers
ha_iot_class: Cloud Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@shmuelzon'
ha_platforms:
  - binary_sensor
  - device_tracker
  - sensor
description: 将 Ituran 添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Ituran

**Ituran** 集成允许您通过 [Ituran APP 服务](https://www.ituran.co.il/ituranfront/comfort-services-2/ituran-app-comfort)从配备 Ituran 的车辆中获取信息。它会从 Ituran 网络服务中获取有关车辆位置的信息。

## 前提条件

您必须拥有一个用于 Ituran APP（[Android](https://play.google.com/store/apps/details?id=com.ituran.forall)/[iOS](https://apps.apple.com/app/id1227756834)）的 Ituran 账户。所有支持该应用的设备，也应支持此集成。

## 配置

要将 Ituran hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ituran)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ituran) 按钮。

- 搜索 **Ituran** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`ID or passport number`**：您在 Ituran 注册时使用的政府身份证号或护照号。
- **`Mobile phone number`**：您在 Ituran 注册时使用的手机号码。一次性密码将发送到此号码。

## 数据更新

信息每 5 分钟从 Ituran 网络服务中获取一次；但是，数据更新的间隔由 Ituran 根据车辆是否静止来决定。

## 支持的功能

### 二进制传感器

Ituran 集成为每辆注册的车辆公开以下二进制传感器：

- **充电** - 仅适用于电动车。车辆的充电状态

### 设备追踪器

Ituran 集成将追踪您账户中注册的每辆车的位置。

### 传感器

Ituran 集成还为每辆注册的车辆公开以下传感器：

- **地址** - 与车辆位置对应的地址，由 Ituran 确定
- **电池电量** - 仅适用于电动车。车辆的电池电量（%）
- **电池电压** - 汽车电池的测量电压（V）。如果安装不支持，该值将被设置为 `-1`
- **朝向** - 车辆所指的方向（0-359°）
- **车辆最后更新时间** - 车辆上次向 Ituran 云端发布其信息的时间
- **里程** - 车辆已行驶的距离（km）
- **剩余续航** - 车辆在电池耗尽前可行驶的距离（km）
- **速度** - 车辆的当前速度（km/h）

## 已知限制

- 当此集成配置到您的账户后，您将无法使用官方应用，因为一次只支持一个连接
  - 作为变通方法，可以在应用中添加另一个用户，使用专门用于 Home Assistant 的不同身份证号和手机号码。
- 车辆静止时，其朝向值不可靠
- 里程值并非从车辆里程表读取，而是通过 GPS 计算得出，因此可能与实际里程表读数略有差异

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

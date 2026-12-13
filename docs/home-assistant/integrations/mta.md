---
title: MTA New York City Transit
ha_release: 2026.3
ha_domain: mta
ha_integration_type: service
ha_category:
  - Public transport
ha_iot_class: Cloud Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@OnFreund'
ha_platforms:
  - sensor
description: 关于如何在 Home Assistant 中集成纽约市地铁和公交实时到站信息的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# MTA New York City Transit

**MTA New York City Transit** 集成使用来自[大都会运输署（MTA）](https://new.mta.info/)的 GTFS-RT 数据，为纽约市交通线路提供实时的地铁和公交到站预测。

## 前提条件

- **地铁追踪**：无需 API 密钥。
- **公交追踪**：需要 [MTA Bus Time API 密钥](https://bustime.mta.info/wiki/Developers/Index)。

## 配置

要将 MTA New York City Transit service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=mta)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=mta) 按钮。

- 搜索 **MTA New York City Transit** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`API key`**：您的 MTA Bus Time API 密钥。公交追踪必需，仅追踪地铁时可选。

## 添加地铁站

要添加地铁到站传感器：

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择 **MTA New York City Transit** 集成。
2. 选择 **Add subway stop**。
3. 从下拉菜单中选择要监控的地铁线路。
4. 选择车站和方向（以 N/S 后缀表示北行/南行）。

## 添加公交站

要添加公交到站传感器：

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择 **MTA New York City Transit** 集成。
2. 选择 **Add bus stop**。
3. 输入公交线路（例如 `M15`、`B46`、`Q10`）。
4. 从列表中选择车站。每个车站都附带方向信息。

:::note
公交追踪需要 API 密钥。如果您在初始设置时未提供，则在尝试添加公交站时会提示您输入。
:::

## 支持的功能

该集成会为每个车站创建一个设备，包含 9 个传感器，覆盖接下来的 3 班即将到站的车辆。

### 传感器

对于接下来的 3 班到站车辆，将创建以下传感器：

- **Arrival**：显示预测到达时间的时间戳传感器。
- **Arrival destination**：列车或公交车的最终目的地。
- **Arrival route**：列车或公交车的线路标识。

## 定义自定义轮询间隔

如果您想定义设备轮询数据的特定时间间隔，可以禁用默认的轮询间隔，并创建自己的轮询自动化。

要关闭默认轮询并创建自己的轮询自动化，请按照以下步骤操作：

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，并选择您的集成。
2. 在集成条目上，选择三个点 [mdi:dots-vertical] 菜单，然后选择**系统选项**。
3. 关闭**启用变更轮询**，然后选择**更新**。
   - 如果 Home Assistant 要求您重启，请重启它。
4. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，并选择**创建自动化** > **创建新自动化**。
5. 添加您希望轮询数据时的触发器和条件。
6. 选择**添加动作**，选择**按类型**，选择**执行动作**，然后选择**执行动作**旁边的 **+**。
7. 在**动作**下，搜索并选择[**更新实体**](/home-assistant/actions/homeassistant.update_entity/)动作。
8. 在**要更新的实体**下，选择您想要轮询的实体。
   - 您只能选择实体。不支持区域、设备和标签。
9. 选择**保存**。

许多集成最多每 10 秒更新一次数据。如果您更频繁地轮询，Home Assistant 会等到 10 秒过后才会再次更新数据。

默认的 轮询间隔为 30 秒。

## 数据更新

该集成每 30 秒 轮询一次 MTA 的实时数据源。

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

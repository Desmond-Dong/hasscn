---
title: Data Grand Lyon
ha_release: 2026.6
ha_domain: data_grand_lyon
ha_integration_type: service
ha_category:
  - Public transport
  - Local services
ha_iot_class: Cloud Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@Crocmagnon'
ha_platforms:
  - binary_sensor
  - calendar
  - diagnostics
  - sensor
description: 关于如何将 Grand Lyon 开放数据集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Data Grand Lyon

**Data Grand Lyon** 集成 集成可让您监控来自 [Grand Lyon 开放数据平台](https://data.grandlyon.com/)（法国里昂市）的数据。

通过此集成，您可以：

- 跟踪公交站点的即将到站发车时间。
- 监控 [Vélo'v](https://velov.grandlyon.com/) 公共自行车站点实时的自行车和停车架可用情况。
- 监控 TCL 驻车换乘（P+R）停车场实时的车位可用情况。
- 关注公交线路的交通警报：中断、道路施工和服务信息。

## 前提条件

此集成使用来自 [Grand Lyon 开放数据平台](https://data.grandlyon.com/)的数据。

您需要在 [data.grandlyon.com](https://data.grandlyon.com/) 上拥有一个账户。如果没有，请注册一个免费账户。有关如何正确创建账户和设置密码的更多信息，请参阅[他们的文档](https://rdata-grandlyon.readthedocs.io/fr/latest/authentification.html)（法语）。

:::note
一些用户报告包含特殊字符的密码会出现问题。如果您在身份验证时遇到问题，请尝试更改密码以移除这些字符。
:::

如果您想监控公交站点，还需要申请访问[实时下一班次数据集](https://data.grandlyon.com/portail/fr/jeux-de-donnees/prochains-passages-reseau-transports-commun-lyonnais-rhonexpress-disponibilites-temps-reel/info)。Vélo'v 站点不需要此操作。

## 配置

要将 Data Grand Lyon service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=data_grand_lyon)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=data_grand_lyon) 按钮。

- 搜索 **Data Grand Lyon** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Username`**：您在 data.grandlyon.com 上的用户名。
- **`Password`**：您在 data.grandlyon.com 上的密码。

设置集成后，您可以在集成的配置页面中将公交站点、Vélo'v 公共自行车站点、驻车换乘停车场和公交线路添加为子条目。

### 添加公交站点

1. 转到 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择 **Data Grand Lyon** 集成。
2. 选择 **Add transit stop**。
3. 选择您要监控的站点。您可以按站点名称、地址或城市筛选列表，或直接输入站点 ID。地址和城市并不总是可用。
4. 选择您要在该站点监控的线路。列表会根据该站点的已知线路预先筛选。您也可以直接输入线路标识符。

- **`Stop ID`**：站点标识符。您可以在 [Grand Lyon 开放数据平台](https://data.grandlyon.com/portail/fr/jeux-de-donnees/points-arret-reseau-transports-commun-lyonnais/donnees)上找到站点标识符。在地图上放大并选择一个站点。ID 将显示在屏幕右侧面板的底部。该字段名为 **id**。
- **`Line`**：公交线路标识符（例如 `C1` 或 `T2`）。

### 添加 Vélo'v 站点

1. 转到 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择 **Data Grand Lyon** 集成。
2. 选择 **Add Vélo'v station**。
3. 选择您要监控的站点。您可以按站点名称、地址或城市筛选列表，或直接输入站点 ID。地址和城市并不总是可用。

- **`Station`**：Vélo'v 站点标识符。您可以在 [Grand Lyon 开放数据平台](https://data.grandlyon.com/portail/fr/jeux-de-donnees/stations-velo-v-metropole-lyon/donnees)上找到站点 ID。在地图上放大并选择一个站点。ID 将显示在屏幕右侧面板的顶部。该字段名为 **idstation**。

### 添加驻车换乘停车场

1. 转到 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择 **Data Grand Lyon** 集成。
2. 选择 **Add park & ride**。
3. 选择您要监控的驻车换乘停车场。您可以按名称搜索列表，或直接输入驻车换乘停车场 ID。

- **`Park & ride`**：驻车换乘停车场标识符。您可以在 [Grand Lyon 开放数据平台](https://data.grandlyon.com/portail/fr/jeux-de-donnees/parcs-relais-reseau-transports-commun-lyonnais-disponibilites-temps-reel/donnees)上找到驻车换乘停车场 ID。在地图上放大并选择一个驻车换乘停车场。ID 将显示在屏幕右侧的面板中。

### 添加公交线路

1. 转到 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择 **Data Grand Lyon** 集成。
2. 选择 **Add transit line**。
3. 选择您要关注的线路。如果线路不在列表中，请输入其线路代码。少数线路没有图标，因此不会出现在列表中。

- **`Line`**：向乘客显示的公交线路代码（例如 `C3`、`A` 或 `T1`）。

## 支持的功能

### 实体

**Data Grand Lyon** 集成提供以下实体。

#### 公交站点传感器

对于您添加的每个公交站点，将创建以下传感器实体：

- **Next departure 1**
  - **Description**：此站点下一辆车（Next departure 1）的发车时间。

- **Next departure 1 direction**
  - **Description**：此站点下一辆车的方向（目的地）。

- **Next departure 1 type**
  - **Description**：发车时间是_估计_（基于实时车辆跟踪）还是_理论_（基于时刻表）。

- **Next departure 2**
  - **Description**：此站点第二辆车的发车时间。

- **Next departure 2 direction**
  - **Description**：此站点第二辆车的方向（目的地）。默认禁用。

- **Next departure 2 type**
  - **Description**：发车时间是_估计_还是_理论_。默认禁用。

- **Next departure 3**
  - **Description**：此站点第三辆车的发车时间。

- **Next departure 3 direction**
  - **Description**：此站点第三辆车的方向（目的地）。默认禁用。

- **Next departure 3 type**
  - **Description**：发车时间是_估计_还是_理论_。默认禁用。

#### Vélo'v 站点二进制传感器

对于您添加的每个 Vélo'v 站点，将创建以下二进制传感器实体：

- **Station open**
  - **Description**：Vélo'v 站点是否开放。开启表示站点开放且可用。关闭表示站点已关闭。

#### Vélo'v 站点传感器

对于您添加的每个 Vélo'v 站点，将创建以下传感器实体：

- **Available bikes**
  - **Description**：站点当前可用的自行车总数。

- **Available mechanical bikes**
  - **Description**：站点可用的机械（非电动）自行车数量。

- **Available electrical bikes**
  - **Description**：站点可用的电动自行车数量。

- **Available stands**
  - **Description**：站点可用的空闲停车架数量。

- **Capacity**
  - **Description**：站点的停车架总数。[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

- **Electrical internal battery bikes**
  - **Description**：站点可用的内置电池电动自行车数量。默认禁用。

- **Electrical removable battery bikes**
  - **Description**：站点可用的可拆卸电池电动自行车数量。默认禁用。

#### 驻车换乘停车场传感器

对于您添加的每个驻车换乘停车场，将创建以下传感器实体：

- **Available parking spaces**
  - **Description**：停车场当前可用的车位数量。

- **Capacity**
  - **Description**：停车场的车位总数。

- **Accessible parking spaces**
  - **Description**：为行动不便人士预留的车位数量。默认禁用。

- **Opening hours**
  - **Description**：停车场的开放时间。默认禁用。

- **Name**
  - **Description**：驻车换乘停车场的名称。默认禁用。

#### 公交线路日历

对于您添加的每条公交线路，将创建一个日历实体：

- **Alerts**
  - **Description**：为此线路发布的交通警报。当警报进行中时实体为_开启_，否则为_关闭_。每个警报都是一个事件，其摘要是 TCL 发布的标题，其描述包含完整消息以及原因（例如 `travaux` 或 `accident voyageur`）和警报类型（`Perturbation`、`Information` 或 `Information ligne`）。

警报文本由交通运营商以法语发布。

:::note
此集成报告的警报类型与 TCL 发布的完全一致。TCL 将大约四分之三的警报标记为中断（Perturbation），包括某个站点被迁移数月的情况，因此仅凭标签无法判断您的行程受到多大影响。请阅读警报内容来判断。如果只想对某些原因做出反应，请检查事件描述中的 `Cause:` 行，例如使用基于 `trigger.calendar_event.description` 的模板条件。
:::

## 自动化示例

### 自动化：在时间段内更频繁地刷新数据

在通勤前获取更新的到站发车数据，而无需在一天中的其余时间提高轮询频率。此蓝图在时间窗口内以可配置的间隔刷新公交站点的传感器——默认情况下，在 8:00 到 9:00 之间每分钟刷新一次。

### 自动化：当您的线路开始交通警报时收到通知

- **触发器**：日历事件开始
  - **日历**：C3 线路警报
- **动作**：发送通知
  - **消息**：警报的摘要

<details>
<summary>交通警报开始时通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify on TCL line alert"
  mode: queued
  triggers:
    - trigger: calendar
      event: start
      entity_id: calendar.line_c3_alerts
  actions:
    - action: notify.notify
      data:
        title: "Alert on line C3"
        message: "{{ trigger.calendar_event.summary }}"
```

</details>

</details>

此示例使用 `mode: queued`，因为多个警报可能同时开始。正如日历文档所建议的，日历触发器应避免使用 `single`，而应使用 `queued` 或 `parallel`。

## 数据更新

此集成默认每 5 分钟从 Data Grand Lyon API 轮询一次数据。

日历每 15 分钟读取一次以供日历触发器使用，因此由警报触发的自动化最多可能在警报开始 15 分钟后才触发。

## 已知限制

- 此集成为每个站点提供最多三个即将到站的发车信息。如果可用的发车信息较少，其余传感器将显示为不可用。
- 地铁没有估计数据，只有理论数据。
- 一些 TCL 警报的结束日期在数年之后。例如，有效期到 2100 年的特殊票价信息。只有此类警报的线路，其日历将永久处于激活状态。
- 警报适用于整条线路，而不是特定站点。添加公交站点不会为您提供其线路的警报；请同时添加该线路。

## 故障排除

### 无法设置集成

#### 症状："Invalid authentication"

尝试设置集成时，表单显示消息 "Invalid authentication"。

##### 描述

这意味着您输入的用户名或密码不正确。

##### 解决方法

要解决此问题，请尝试以下步骤：

1. 确保您使用的是 [data.grandlyon.com](https://data.grandlyon.com/) 的凭据。
2. 直接登录 Grand Lyon 数据门户，验证您的凭据是否有效。
3. 如果您忘记了密码，请在 Grand Lyon 数据门户上重置。

### 公交站点不显示数据

首先，确保线路标识符和站点 ID 正确。您可以在 [Grand Lyon 开放数据平台](https://data.grandlyon.com/portail/fr/jeux-de-donnees/prochains-passages-reseau-transports-commun-lyonnais-rhonexpress-disponibilites-temps-reel/info)上验证这些信息。

如果标识符正确，则可能是数据源本身没有该站点的实时数据。并非每个站点或一天中的每个时段都有实时发车数据。您可以使用官方 [TCL 应用](https://www.tcl.fr/decouvrir/les-applications-tcl/lapplication-tcl)检查数据源是否有实时数据。在应用中打开您的站点并查看下一班发车：

- 如果下一班发车显示绿色实时指示器，则数据源中有实时数据，集成应能报告发车信息。

  ![Screenshot of the TCL app showing departures with a green real-time indicator](/home-assistant/images/integrations/data_grand_lyon/tcl_live_data.jpeg)

- 如果下一班发车显示为灰色（例如，作为固定时间或显示为 **Terminus de la ligne**），则数据源中很可能没有实时数据。

  ![Screenshot of the TCL app showing departures in gray without real-time data](/home-assistant/images/integrations/data_grand_lyon/tcl_no_live_data.jpeg)

当数据源没有实时数据时，通常稍后会恢复。有时数据在几小时后恢复，有时需要几天。

### Vélo'v 站点不显示数据

确保站点 ID 正确。您可以在 [Grand Lyon 开放数据平台](https://data.grandlyon.com/portail/fr/jeux-de-donnees/stations-velo-v-metropole-lyon/donnees)上验证。

### 驻车换乘停车场不显示数据

确保驻车换乘停车场 ID 正确。您可以在 [Grand Lyon 开放数据平台](https://data.grandlyon.com/portail/fr/jeux-de-donnees/parcs-relais-reseau-transports-commun-lyonnais-disponibilites-temps-reel/donnees)上验证。

### 公交线路不显示警报

日历为空表示该线路当前没有发布的警报，这是大多数线路的正常状态。如果您预期有警报，请检查线路代码是否与 TCL 向乘客显示的一致。代码区分大小写且不含空格。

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

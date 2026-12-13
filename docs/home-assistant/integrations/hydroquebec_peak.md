---
title: Hydro-Québec Peak Events
ha_release: 2026.11
ha_domain: hydroquebec_peak
related:
  - url: https://www.hydroquebec.com/residential/energy-wise/offers-to-save-this-winter/
  - title: Hydro-Québec 冬季节省优惠
  - url: https://www.hydroquebec.com/documents-data/open-data/
  - title: Hydro-Québec 开放数据
  - url: https://donnees.hydroquebec.com/explore/dataset/evenements-pointe/information/
  - title: 峰值需求事件 – 冬季数据集
ha_integration_type: service
ha_category:
  - Energy prices
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@Beat-YT'
ha_platforms:
  - binary_sensor
  - sensor
description: 将 Hydro-Québec 峰值事件集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Hydro-Québec Peak Events

**Hydro-Québec 峰值事件**集成用于跟踪由加拿大魁北克省电力公司 [Hydro-Québec](https://www.hydroquebec.com/) 发布的冬季峰值需求事件（_événements de pointe_）。

峰值事件发生在魁北克的冬季（12 月 1 日至 3 月 31 日）。当寒冷天气导致电力需求升高时，Hydro-Québec 会发布这些事件。参加了峰值节省优惠（例如冬季信用选项或 Rate Flex D）的用户会在这些事件期间减少用电量，作为回报，他们将获得账单抵扣或更低的费率。此集成公开事件时间表，以便您的自动化能够为峰值事件做好准备并作出响应。例如，您可以在事件开始前预热房屋，并在事件进行期间调低恒温器。

该集成使用 [Hydro-Québec 的公开开放数据](https://www.hydroquebec.com/documents-data/open-data/)。它不会连接到您的 Hydro-Québec 账户，也不需要任何凭据。

## 配置

要将 Hydro-Québec Peak Events service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=hydroquebec_peak)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=hydroquebec_peak) 按钮。

- 搜索 **Hydro-Québec Peak Events** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Offer`**：您所参加的 Hydro-Québec 峰值节省优惠。该列表从 Hydro-Québec 开放数据中获取当前季度的数据，包括住宅和商业优惠。

要跟踪多个优惠，请再次添加该集成并选择另一个优惠。每个已配置的优惠都会显示为独立的设备，并拥有自己的一组实体。

## 支持的功能

对于每个已配置的优惠，该集成提供以下实体。事件由 Hydro-Québec 在发生前几小时发布，通常是前一天。

### 二进制传感器

- **峰值事件进行中**
  - **描述**：当峰值事件正在进行时为开启。
- **今日上午峰值事件**和**今日下午峰值事件**
  - **描述**：当今天安排了上午或下午的峰值事件时为开启。适用于具有固定事件时间窗口的住宅优惠，此类优惠中每天变化的只是是否发生事件。
- **明日上午峰值事件**和**明日下午峰值事件**
  - **描述**：当明天安排了上午或下午的峰值事件时为开启。例如，您可以在晚上决定是否在夜间为汽车充电或提前预热。

### 传感器

- **峰值事件开始**
  - **描述**：正在进行的峰值事件或下一个即将发生事件的开始时间。当没有安排事件时，状态为 `unknown`。
- **峰值事件结束**
  - **描述**：正在进行的峰值事件或下一个即将发生事件的结束时间。当没有安排事件时，状态为 `unknown`。

## Hydro-Québec 峰值事件自动化示例

### 自动化：在峰值事件前后运行动作

此蓝图在三个时刻运行动作：峰值事件开始前的可配置时间、事件开始时以及事件结束时。例如，自动化可以在事件开始前预热房屋，在事件开始时调低恒温器，并在事件结束时恢复正常温度。Hydro-Québec 建议在事件开始前约两小时进行预热。

## 数据更新

该集成每 15 分钟轮询一次 Hydro-Québec 的开放数据。在两次更新之间，当事件开始或结束时以及午夜时分，实体也会自动刷新，以确保信息保持最新。

## 已知限制

- 事件的可用性、时间和提前期完全由 Hydro-Québec 决定。该集成按发布的数据进行显示。在冬季（12 月至 3 月）之外，大多数优惠不会发布任何事件。
- 此集成仅涵盖 Hydro-Québec 峰值事件。它与 Hilo 需求响应计划无关，后者是一项独立的服务，有自己的资格要求和时间安排。
- 该集成仅提供事件时间表。它不会报告您的用电量或您获得的抵扣；这些信息可在您的 Hydro-Québec 账户中查看。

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

---
title: Hase iQ
ha_release: 2026.11
ha_domain: hase_iq
ha_integration_type: device
ha_category:
  - Thermostats & heating
ha_iot_class: Local Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@bbayszczak'
ha_platforms:
  - sensor
description: 关于如何在 Home Assistant 中读取 Hase iQ 柴火炉状态的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Hase iQ

**Hase iQ** 集成 集成让您可以在 Home Assistant 中关注带有 iQ 燃烧监测功能的 HASE 柴火炉：燃烧阶段、炉膛温度、升温进度以及燃烧性能。

所有数据都保留在您的家中：Home Assistant 通过本地网络直接读取柴火炉，无需厂商应用、账户或任何云服务。您可以在仪表盘中使用这些读数，或在自动化中使用它们，例如在需要添加木柴时收到通知。

该集成为只读。它无法点火、调节或关闭柴火炉。

这是一个独立的集成。它与 HASE 无关联，也未获得 HASE 的认可或支持。

## 支持的设备

该集成支持您通过 **flamemonitor** 应用关注的 Hase iQ 柴火炉。

它已在一台 Web 界面报告版本为 1.4 的柴火炉上进行了测试。

较新的 Hase iQ 柴火炉（通过 **HASE iQ** 应用关注）尚未经过测试，可能无法工作。它们的协议未知。

## 前提条件

1. 确保柴火炉已连接到您的本地网络，并且 **flamemonitor** 应用能够看到它。
2. 找到柴火炉的 IP 地址，例如在您的路由器中查找。
3. 在路由器中为柴火炉分配一个固定的 IP 地址。该集成不会自动发现柴火炉，因此如果其 IP 地址发生变化，Home Assistant 将无法再访问它。

## 配置

要将 Hase iQ device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=hase_iq)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=hase_iq) 按钮。

- 搜索 **Hase iQ** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：柴火炉的 IP 地址或主机名。例如，`192.168.1.100`。在设置完成之前会检查柴火炉是否可达。

## 支持的功能

该集成为柴火炉添加一个设备，包含以下传感器。

### 传感器

- **Phase（阶段）**
  - **描述**：柴火炉的燃烧阶段。
  - **取值**：Idle（空闲，无火）、Heating up（升温中）、Nominal（柴火炉已达到额定温度）、Needs wood（需要添加木柴）以及 Burning out（燃烧将尽，请勿添加木柴）。
- **Temperature（温度）**
  - **描述**：炉膛内的温度，单位为 °C。
- **Heat-up（升温）**
  - **描述**：柴火炉升温过程的进度，以百分比表示。
  - **备注**：仅在柴火炉升温期间报告。在其他阶段为未知。
- **Performance（性能）**
  - **描述**：柴火炉报告的燃烧性能指数，以百分比表示。
  - **备注**：仅在柴火炉达到额定温度后报告。在其他阶段为未知。

## 数据更新

该集成每 30 秒轮询一次柴火炉。

## 已知限制

- 这些读数仅供参考。它们不是安全设备，不能替代烟雾报警器、一氧化碳报警器或定期清扫烟囱。
- 柴火炉的网络接口没有身份验证。请勿将其暴露在互联网上。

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

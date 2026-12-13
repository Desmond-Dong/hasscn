---
title: Guntamatic
ha_release: 2026.6
ha_domain: guntamatic
ha_integration_type: device
ha_category:
  - Thermostats & heating
ha_iot_class: Local Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@JensTimmerman'
ha_platforms:
  - sensor
description: Guntamatic 木材/颗粒燃料加热炉集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Guntamatic

Guntamatic 集成允许您从 Home Assistant 监控您的 [Guntamatic](https://www.guntamatic.com) 木材或颗粒燃料加热炉。

## 支持的设备

此集成已在运行固件 32a 的 Guntamatic BMK 20 kW 上测试。其他 Guntamatic 加热炉如果提供相同的本地网页界面，也可能可以使用。

要检查您的加热炉是否提供此界面：

1. 在网页浏览器中打开 `http://<ip>/daqdata.cgi`，并将 `<ip>` 替换为您加热炉的 IP 地址。
2. 确认响应中包含加热炉报告的当前数值。

具体的数据点及其名称可能因加热炉型号和固件版本而异。

## 前提条件

您的 Guntamatic 加热炉必须连接到本地网络，并可通过其 IP 地址或主机名访问。
请在 Guntamatic 的屏幕上检查：Customer Level（客户级别）、Detailed Display（详细显示），向下滚动到网络部分。

## 配置

要将 Guntamatic device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=guntamatic)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=guntamatic) 按钮。

- 搜索 **Guntamatic** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：您的 Guntamatic 加热炉的 IP 地址或可解析的主机名。例如，`192.168.1.42` 或 `kessel001.internal`

## 数据更新

该集成每 30 秒轮询一次 Guntamatic 加热炉。加热炉不支持推送更新。所有传感器（包括加热回路设备的传感器）都在这一次轮询中刷新。

加热炉提供一个可能同时服务于其他工具或仪表盘的小型嵌入式网页界面。多个客户端同时轮询相同的端点可能会影响响应时间，因此请避免添加以高频率读取这些端点的其他集成或脚本。

## 设备

加热炉本身表示为一个设备。每个连接的加热回路表示为一个额外的设备（"Heating circuit N"，即加热回路 N），因此其实体可以轻松分配到其供暖房间所在的区域。仅会创建报告数据的加热回路。

## 传感器

该集成为加热炉提供的每个数据点创建一个传感器。可用的传感器取决于加热炉型号和固件版本。示例传感器包括锅炉温度、室外温度和缓冲罐负载。请注意，值为 `-20.00 °C` 或 `-9.00 °C` 的传感器不会被返回。

以下传感器适用于 Guntamatic BMK 20 加热炉：

- **锅炉温度**（Boiler temperature）：
  - **描述**：锅炉本身热水的当前温度
  - **示例值**：14.09
  - **单位**：°C

- **缓冲罐负载**（Buffer load）：
  - **描述**：热缓冲罐的当前负载百分比
  - **示例值**：22

- **缓冲罐底部温度**（Buffer bottom temperature）：
  - **描述**：在缓冲罐底部测得的温度
  - **示例值**：34.01
  - **单位**：°C

- **缓冲罐中部温度**（Buffer center temperature）：
  - **描述**：在缓冲罐中部测得的温度
  - **示例值**：43.48
  - **单位**：°C
- **缓冲罐顶部温度**（Buffer top temperature）：
  - **描述**：在缓冲罐顶部测得的温度
  - **示例值**：44.56
  - **单位**：°C

- **生活热水回路 0 温度**（Domestic hot water circuit 0 temperature）：
  - **描述**：生活热水回路 0 的温度
  - **示例值**：44.50
  - **单位**：°C

- **室外温度**（Outdoor temperature）：
  - **描述**：由外部传感器测得的室外环境温度
  - **示例值**：16.15
  - **单位**：°C

- **程序**（Program）：
  - **描述**：当前的全局运行程序模式
  - **可能的值**：
    - 离家模式
    - 生活热水
    - 生活热水加强
    - 供暖
    - 关闭
    - 节能模式
    - 定时器
  - **单位**：无

- **状态**（Status）：
  - **描述**：系统的当前运行状态。
  - **示例值**：Service Ign.
  - **单位**：无

### 加热回路设备

每个连接的加热回路设备提供以下传感器：

- **房间温度**（Room temperature）：
  - **描述**：此加热回路的房间温度传感器读数。
  - **单位**：°C

- **供水温度**（Flow temperature）（诊断）：
  - **描述**：流向此回路的水的温度。
  - **单位**：°C

- **水泵**（Pump）（诊断）：
  - **描述**：循环泵的运行模式。
  - **可能的值**：Auto（自动）、Non-stop（不停机）、Off（关闭）

- **程序**（Program）：
  - **描述**：此加热回路的活动程序。
  - **可能的值**：Off（关闭）、Timer（定时器）、Heat（供暖）、Setback mode（节能模式）、Setback mode until（节能模式直至）

### 额外传感器

额外传感器[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)，可以在实体设置中启用。这些包括缓冲罐分级温度（顶部/底部 0–2）、辅助和额外生活热水泵、额外生活热水温度、锅炉分流泵、吸气风机、一次风和二次风、CO₂ 含量、中断、运行时间（小时）和保养日期（下一次保养，ISO 日期格式）。

## 示例

### 缓冲罐负载过低通知

当缓冲罐负载低于所选百分比时收到通知，以便您知道该添加燃料了。

### 保养提醒

当灰盒需要清空或定期保养即将到期时收到通知。

## 移除集成

此集成遵循标准的集成移除流程。无需额外的步骤。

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

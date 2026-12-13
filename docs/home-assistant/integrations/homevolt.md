---
title: Homevolt
ha_domain: homevolt
ha_release: 2026.3
ha_integration_type: device
ha_category:
  - Solar & batteries
ha_iot_class: Local Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@danielhiversen'
  - '@liudger'
ha_platforms:
  - diagnostics
  - number
  - select
  - sensor
  - switch
description: 将 Homevolt 电池本地连接，以便在 Home Assistant 中公开传感器和控制项。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Homevolt

**Homevolt** 集成 集成让 Home Assistant 能够通过网络从您的 Homevolt 电池读取本地数据，无需云端。

## 配置

要将 Homevolt device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=homevolt)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=homevolt) 按钮。

- 搜索 **Homevolt** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

必须在 Homevolt 设备上显式启用 API 访问；请联系 Tibber 客户支持以激活 API。
配置需要设备的 IP 地址，以及设备上设置的密码（如有）。

- **`Host`**：您的 Homevolt 设备的 IP 地址或主机名。您可以在路由器中或通过设备的发现功能找到它。
- **`Password`**：您的 Homevolt 设备的密码（如果设备受密码保护）。如果未设置密码，请留空。

## 传感器

该 集成 集成会创建设备报告的传感器，包括：

- 功率（W）和电能（Wh/kWh）
- 电压（V）和电流（A）
- 温度（°C）和频率（Hz）
- 电池百分比（%）
- 信号强度（dB）
- 文本、计数或计划状态值

## 开关

该 集成 集成会创建以下开关：

- **本地模式（Local mode）**：启用或禁用本地控制模式。

## 选择器

**电池模式（Battery mode）** 选择器用于更改电池的运行模式。它仅在 **本地模式** 开关启用时可用。

可用模式：

- 空闲（Idle）
- 逆变器充电（Inverter charge）
- 逆变器放电（Inverter discharge）
- 频率备用（Frequency reserve）
- 太阳能充电（Solar charge）

## 数字输入

该 集成 集成提供以下功率控制项：

- **功率设定点（Power setpoint）**：设置电池功率目标。
- **电网进口限制（Grid import limit）**：设置从电网导入的最大功率。
- **电网出口限制（Grid export limit）**：设置向电网导出的最大功率。

每个控制项接受 0 到 11,000 W 的值，以 100 W 为增量。

这些控制项仅在启用 **本地模式** 时可用。**功率设定点** 在 **逆变器充电** 和 **逆变器放电** 模式下可用。**电网进口限制** 和 **电网出口限制** 在 **频率备用** 模式下可用。数字控制项在 **空闲** 和 **太阳能充电** 模式下不可用。

## 数据更新

该集成每 15 秒 轮询 一次 Homevolt 电池。

## 故障排除

- `Failed to connect`：确认 IP 地址正确、设备已通电，并且设备在您的网络中可访问。
- `Invalid authentication`：核实设备密码，如果未配置密码，请将其移除。
- 数字控制项不可用：启用 **本地模式** 并选择支持所需控制项的 **电池模式**。

## 移除集成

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

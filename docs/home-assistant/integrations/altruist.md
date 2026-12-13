---
title: Altruist
ha_release: 2025.7
ha_domain: altruist
ha_integration_type: device
ha_category:
  - Air quality
ha_iot_class: Local Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@airalab'
  - '@LoSk-p'
ha_platforms:
  - sensor
description: 如何在 Home Assistant 中设置 Altruist 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Altruist

**Altruist** 集成 将 Home Assistant 连接到[空气质量传感器“Altruist”](https://robonomics.network/devices/altruist/)——一款专为去中心化环境监测设计的设备。它通过 HTTP 从传感器采集噪声、粉尘和温度数据，并使其在 Home Assistant 中作为本地可用的实体提供。

## 配置

要将 Altruist device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=altruist)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=altruist) 按钮。

- 搜索 **Altruist** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`IP 地址`**：你的 Altruist 设备的本地 IP 地址。

## 可用传感器

该集成将从每个设备获取数据。支持以下传感器：

- 湿度
- 温度
- 大气压力
- PM2.5 密度
- PM10 密度
- 环境噪声水平
- 二氧化碳（CO2）水平
- 总挥发性有机化合物（TVOC）
- 环境辐射水平
- Wi-Fi 信号强度

## 数据更新

该集成每 15 秒对 Altruist 传感器进行一次 轮询。

## 移除集成

该集成遵循标准的集成移除流程，无需额外步骤。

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

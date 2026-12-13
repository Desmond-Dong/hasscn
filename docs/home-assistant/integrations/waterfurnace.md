---
title: WaterFurnace
ha_release: 0.62
ha_domain: waterfurnace
ha_integration_type: device
ha_category:
  - Heat pumps & air conditioning
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@sdague'
  - '@masterkoppa'
ha_platforms:
  - climate
  - sensor
description: 如何将 WaterFurnace 地热系统集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# WaterFurnace

**WaterFurnace** 集成 集成通过与 WaterFurnace Symphony 网站的 WebSocket 通信，向您展示系统中的许多传感器。虽然这不是官方 API，但它与 Symphony 网站所基于的后端相同，因此应该相当稳定。

## Climate

该集成会为您账户中找到的每个地热系统创建一个 climate 实体（entity）。您可以使用此实体直接从 Home Assistant 设置目标温度、湿度设定点和 HVAC 模式。

目前不支持将设备设置为 E-Heat 模式。如果您需要使用 E-Heat，可以通过恒温器、Symphony 网站或 Symphony 应用进行设置。

## 传感器

该集成公开以下传感器（如果可用）：

- 恒温器设定点
- 恒温器当前温度
- 出风温度
- 进水/出水回路温度
- 水流速率
- 当前湿度
- 当前湿度设定点
- 系统总功率（瓦特）
- 炉体模式
- 压缩机功率
- 风扇功率
- 辅助功率
- 回路泵功率
- 压缩机速度
- 风扇速度

## 能源

该集成还能够跟踪历史能源使用情况。您可以在能源仪表盘中跟踪总能耗。此数据每 2 小时刷新一次，因此您的能源使用数据可能会有延迟。

首次设置时，该集成会尝试获取最近 13 个月的可用数据。这可能需要长达 40 分钟才能完成。

## 前提条件

要在您的安装中使用 Waterfurnace，您需要使用您的 Symphony Waterfurnace 账户配置该集成。

## 配置

要将 WaterFurnace device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=waterfurnace)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=waterfurnace) 按钮。

- 搜索 **WaterFurnace** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`username`**：您的 Symphony WaterFurnace 账户的电子邮件地址
- **`password`**：您的 Symphony WaterFurnace 账户的密码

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

## 限制

如果您的账户有多个位置，则只有第一个位置中的设备可用。

此模块使用的 WebSocket 接口需要主动轮询，以防止服务器端关闭连接。默认情况下，此轮询每 10 秒进行一次。所有传感器都会在每个轮询周期内更新。

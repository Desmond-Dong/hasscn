---
title: AiDot
ha_release: 2026.6
ha_domain: aidot
ha_integration_type: hub
ha_category:
  - Bulbs & lamps
ha_iot_class: Local Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@s1eedz'
  - '@HongBryan'
ha_platforms:
  - light
description: 将 AiDot Wi-Fi 灯与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# AiDot

[AiDot](https://www.aidot.com/) 集成 集成允许您使用 Home Assistant 控制 Wi-Fi 灯。

## 支持的设备

- A19
- BR30

## 前提条件

- 您的设备需要先通过官方 AiDot 应用添加到您的账户。
- 仅支持使用用户名和密码登录。

## 配置

要将 AiDot hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=aidot)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=aidot) 按钮。

- 搜索 **AiDot** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Country`**：您登录 AiDot 应用时使用的国家/地区。
- **`Username`**：您登录 AiDot 应用时使用的用户名。
- **`Password`**：您登录 AiDot 应用时使用的密码。

## 支持的功能

该集成为每个设备添加一个灯实体。

### 灯

所有灯均支持开启和关闭，以及调节亮度。

根据设备的不同，还可能提供以下功能：

- **色温**：以开尔文为单位调节白光的冷暖。支持的范围因设备而异（例如，2700 K 至 6500 K）。
- **RGBW 颜色**：使用红、绿、蓝和白通道调节颜色。支持 RGBW 的设备也支持色温控制。

## 数据更新

- 成功登录后，集成会从 AiDot 云端检索设备列表。
- 初次检索到设备列表后，集成每 6 小时检查一次云端，并处理任何新增或删除。
- 集成会与每个设备保持持久的 TCP 连接，并在设备状态发生变化时接收实时状态更新。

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

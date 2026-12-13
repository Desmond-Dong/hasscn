---
title: Cync
ha_release: 2025.10
ha_domain: cync
ha_integration_type: hub
ha_category:
  - Bulbs & lamps
ha_iot_class: Cloud Push
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@Kinachi249'
ha_platforms:
  - light
description: 将 Cync 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Cync

**Cync** 集成 用于集成 [GE Lighting](https://www.gelighting.com/) 销售的智能设备。Cync，前身为 "C by GE"，是 GE Lighting 智能设备产品线的名称。

## 前提条件

- 使用此集成（integration）需要拥有一个 Cync 账户。
- 任何您想添加到 Home Assistant 的设备，必须先通过 Cync 应用进行设置。
- 您的 Cync 账户中至少需要设置一台通过 Wi-Fi 连接的设备。
  - 较旧的、仅支持蓝牙的 Cync 设备，如果没有 Cync 网桥设备，可能无法被集成识别。

## 配置

要将 Cync hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=cync)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=cync) 按钮。

- 搜索 **Cync** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Email`**：您的 Cync 账户的电子邮箱地址
- **`Password`**：您的 Cync 账户的密码

## 支持的功能

**Cync** 集成提供以下实体（entity）。

### 灯光

- 支持的操作：
  - 开/关
  - 亮度*
  - 色温*
  - RGB 颜色*

*如果设备支持。

## 已知限制

- 以下灯光功能尚不支持：
  - 动态效果
  - 灯光秀
  - 音乐秀
  - LED 灯带分段控制
- Cync 服务器一次只允许一个账户实例连接。如果在 Home Assistant 运行时打开 Cync 应用，集成将短暂失去连接。它会在 10 秒的等待期后自动重新连接。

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

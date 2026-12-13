---
title: Xthings Cloud
ha_release: 2026.6
ha_domain: xthings_cloud
ha_integration_type: hub
ha_category:
  - Bulbs & lamps
  - Locks & access
ha_iot_class: Cloud Push
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@XthingsJacobs'
ha_platforms:
  - camera
  - light
  - lock
  - switch
description: 通过 Home Assistant 连接和控制 Xthings Cloud 智能家居设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Xthings Cloud

**Xthings Cloud** 集成 集成允许您通过 Xthings Cloud 服务控制和监控您的 [Xthings](https://xthings.com) 智能家居设备。该集成目前支持 **U-tec Bright A19 Color** 智能灯泡。

使用场景：通过 WebSocket 推送实时状态更新，在单个 Home Assistant 仪表盘上控制您的 Xthings 智能灯具。

## 支持的设备

支持以下设备类型：

- **U-tec Bright A19 Color 灯泡（Xthings Cloud）**：开/关、亮度、HS 颜色、色温

## 前提条件

在设置该集成之前，请确保您已具备：

1. 一个 **Xthings Cloud** 账户。您可以在 **Xthings** 移动应用中创建一个。
2. 至少一个已在 **Xthings** 应用中添加且在线的灯具设备。
3. 如果您的账户启用了双因素认证（2FA），请确保能够访问您注册的电子邮箱或手机以接收验证码。

## 配置

要将 Xthings Cloud hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=xthings_cloud)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=xthings_cloud) 按钮。

- 搜索 **Xthings Cloud** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Email`**：用于注册 Xthings Cloud 账户的电子邮箱地址。
- **`Password`**：您的 Xthings Cloud 账户密码。该密码仅在登录时使用，不会被存储。
- **`Verification code`**：发送到您的电子邮箱或手机的 6 位验证码。仅当您的账户启用了 2FA 时才需要。

## 支持的功能

**Xthings Cloud** 集成提供以下实体。

### 灯

- **智能灯**
  - **描述**：开/关、亮度（0–100%）、HS 颜色和色温（2000–6500K）控制。
  - **备注**：状态中包含亮度的设备会自动注册为灯实体。

## 数据更新

**Xthings Cloud** 集成结合使用推送和 轮询 来进行数据更新：

- **WebSocket 推送**（主要方式）：该集成与 Xthings Cloud 保持持久的 WebSocket 连接。设备状态变化和上线/离线事件会实时推送，通常在 1–2 秒内完成。
- **轮询**（备用方式）：作为安全保障，该集成每 30 分钟轮询一次云端 API，以确保在 WebSocket 消息丢失的情况下数据保持一致。

## 已知限制

- 该集成通过 Xthings Cloud 服务与设备通信。如果云服务不可用，则无法控制设备。

## 故障排除

### 设置期间无法连接

#### 症状：“无法连接到 Xthings Cloud”

设置表单显示错误“无法连接到 Xthings Cloud”。

#### 解决方法

1. 检查您的互联网连接。
2. 确认您的网络可以访问 `api.cloud.xthings.com`。
3. 如果您位于公司防火墙或代理之后，请确保允许访问 `api.cloud.xthings.com` 的 HTTPS 流量。

### 密码错误

#### 症状：“密码错误”

设置表单显示错误“密码错误”。

#### 解决方法

1. 在 Xthings 移动应用中仔细核对您的密码。
2. 如果您忘记了密码，请使用应用中的“忘记密码”功能重置密码。

### 设备未显示

设置成功后，部分或全部设备缺失。

#### 解决方法

1. 确保设备已在 Xthings 移动应用中添加且在线。
2. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) > **Xthings Cloud** > **⋮** > **重新加载** 进行刷新。
3. 检查 Home Assistant 日志中是否有来自 `xthings_cloud` 的错误消息。

## 移除集成

该集成遵循标准的集成移除流程。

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

---
title: BUSY Bar
ha_categories:
  - sensors
ha_release: 2026.12
ha_iot_class: Local Polling
ha_codeowners:
  - '@truetug'
  - '@gornekich'
ha_domain: busybar
ha_config_flow: true
ha_zeroconf: true
ha_platforms:
  - sensor
ha_integration_type: device
ha_category:
  - Sensors
ha_quality_scale: bronze
description: 在 Home Assistant 中监控 BUSY Bar 的电池和 Wi-Fi 连接状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# BUSY Bar

**BUSY Bar** 集成 用于监控您的 [BUSY Bar](https://busy.app) 的电池和 Wi-Fi 连接状态。它通过本地网络直接与该设备通信，无需云账户。

## 支持的设备

- BUSY Bar

## 前提条件

1. 通过 BUSY 应用设置您的设备，并将其连接到与 Home Assistant 相同的网络。
2. 通过 USB 将设备连接到电脑，并在浏览器中打开其网页界面 `http://10.0.4.20`。
3. 在 **Network** > **HTTP API** 下，启用通过 Wi-Fi 的 HTTP API 访问。如果启用了密码保护，请将该密码作为 API 密钥填入 Home Assistant。

## 配置

要将 BUSY Bar device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=busybar)

BUSY Bar 可以被 Home Assistant 自动发现。如果发现了一个实例，
它将显示为 **已发现**。然后您就可以立即进行设置。

<details>
<summary>手动配置步骤</summary>

如果没有被自动发现，别担心！您可以设置一个
手动集成条目：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=busybar) 按钮。

- 搜索 **BUSY Bar** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：设备的 IP 地址或主机名。您可以在路由器中找到其 IP 地址。仅当手动添加设备时才需要填写此字段。
- **`API key`**：在设备网页界面中 **Network** > **HTTP API** 下配置的密码。仅当启用了密码保护时才会显示此字段。Home Assistant 会用它换取访问令牌（access token），并在后续连接中使用该令牌。

## 支持的功能

### 传感器

- **Battery（电池）**：剩余电量，以百分比表示。
- **Wi-Fi signal（Wi-Fi 信号）**：Wi-Fi 信号强度，单位为 dBm。

## 数据更新

该集成每 30 秒轮询一次设备的状态和 Wi-Fi 连接详情。

## 已知限制

该集成仅用于监控您的设备。它无法控制会话、显示通知或提供按钮事件。

## 故障排除

<details>
<summary>设备已被发现但无法添加</summary>

即使 HTTP API 已禁用，设备仍会在网络上广播自身。请通过 USB 连接设备，打开 `http://10.0.4.20`，在 **Network** > **HTTP API** 下启用访问，然后重新添加。

</details>

<details>
<summary>无法连接到设备</summary>

请确保设备已通电，并与 Home Assistant 连接到同一网络。访客网络和独立子网可能会阻止发现或通信。如果自动发现未找到设备，请使用其 IP 地址或主机名手动添加。

</details>

<details>
<summary>访问令牌失效</summary>

如果您在设备上删除了 Home Assistant 令牌或重置了设备，该集成将无法进行身份验证。请移除该集成条目并重新添加设备，以获取新的令牌。

</details>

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

当您移除该集成时，Home Assistant 会尝试在设备上撤销其访问令牌。如果设备无法访问，您可以在设备的 Home Assistant 设置中删除该令牌。

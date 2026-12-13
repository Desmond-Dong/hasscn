---
title: Redgtech
ha_release: 2026.3
ha_domain: redgtech
ha_integration_type: service
ha_category:
  - Plugs & switches
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@jonhsady'
  - '@luan-nvg'
ha_platforms:
  - switch
description: 将您的 Redgtech 智能开关与 Home Assistant 集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Redgtech

**Redgtech** 集成 将您的 [Redgtech](https://redgtech.com.br/) 智能开关连接到 Home Assistant。Redgtech 是一个巴西智能家居品牌，生产连接云端的开关和继电器。通过此集成，您可以直接从 Home Assistant 控制和监控您的 Redgtech 开关。

## 前提条件

1. 如果您还没有 **Redgtech** 账户，请先创建一个。
2. 使用 Redgtech 应用将您的设备添加到账户中。

## 配置

要将 Redgtech service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=redgtech)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=redgtech) 按钮。

- 搜索 **Redgtech** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Email`**：与您的 Redgtech 账户关联的电子邮件地址。
- **`Password`**：您的 Redgtech 账户密码。

## 支持的功能

### 开关

**Redgtech** 集成为您 Redgtech 账户中的每个智能开关提供一个开关实体（entity）。每个开关实体都支持开启和关闭。

## 数据更新

**Redgtech** 集成每 15 秒轮询一次 Redgtech 云端 API 以获取设备状态。该集成会在需要时自动处理令牌续期，因此您无需手动重新进行身份验证。

## 故障排除

### 集成无法连接

请确保您的互联网连接正常，并且您的 Redgtech 设备在 Redgtech 应用中可见且可控制。如果不可见或不可控制，请检查设备的电源和网络连接。

### 设置后设备未出现

请确保您的设备已在 Redgtech 应用中正确配置，并且您的 Redgtech 账户有权访问这些设备。如果设备仍然缺失，请尝试移除并重新添加该集成。

### 身份验证错误

请验证您的电子邮件地址和密码是否正确，以及您的 Redgtech 账户是否处于活动状态。您可以通过登录 Redgtech 应用来确认您的凭据。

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

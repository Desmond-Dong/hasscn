---
title: Fing
ha_release: 2025.11
ha_domain: fing
ha_integration_type: service
ha_category:
  - Network presence
ha_iot_class: Local Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@Lorenzo-Gasparini'
ha_platforms:
  - device_tracker
description: 将 Fing Agent 与 Home Assistant 集成的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Fing

**Fing** 集成 允许 Home Assistant 获取本地网络上设备的详细信息。[Fing](https://www.fing.com/) 通过直观的工具帮助家庭用户和 IT 专业人员监控、保护并了解他们的网络，使连接管理变得简单而高效。
通过 [Local API](https://www.fing.com/developers/local-api/) 进行连接后，Fing 会自动构建并同步设备清单，以检测在线状态并触发自动化。

## 前提条件
- 安装 [Fing](https://www.fing.com/) 并设置 Fing Agent（[Fing Agent](https://www.fing.com/agent/)、Fingbox 或 [Fing Desktop](https://www.fing.com/desktop/)）。
- 确保您的 Fing Agent 上已启用 [Local API](https://www.fing.com/developers/local-api/)。
- 您需要 Fing Agent 的 IP 地址、端口和 API 密钥才能完成设置。

## 配置

要将 Fing service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=fing)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=fing) 按钮。

- 搜索 **Fing** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 故障排除

如果您在使用 **Fing 集成** 时遇到问题，请尝试以下操作：

- 确认 Fing Agent 正在运行，并且可以在您的网络上访问。
- 核对 Home Assistant 中配置的 IP 地址和端口是否与 Fing Agent 的实际设置一致。
- 确保您的 Local API 版本为 **1.1.0** 或更新版本。

## 移除集成

您可以按照标准的 Home Assistant 流程移除此集成。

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

删除集成后，如果您不再打算使用 Fing Local API，也可以在您的网络上将其禁用。

---
title: Duck DNS
ha_release: 0.55
ha_domain: duckdns
ha_integration_type: service
ha_category:
  - Routers & network
ha_iot_class: Cloud Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@tr4nt0r'
description: 让您的公网 IP 地址与您的 Duck DNS 子域名保持同步。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Duck DNS

**Duck DNS** 集成 可让您的 Duck DNS 子域名与您当前的公网 IP 地址保持同步。

## 关于 Duck DNS

[Duck DNS](https://www.duckdns.org) 是一项免费的动态 DNS 服务，可让您在 `duckdns.org` 下为路由器使用的公网 IP 地址分配一个自定义子域名。当您的互联网服务提供商动态分配 IP 地址、导致其随时间变化时，这尤其有用。Duck DNS 可确保您选择的子域名始终指向正确的 IP。

:::note
如果您正在运行适用于 Home Assistant 的 Duck DNS 应用（以前称为 Duck DNS 附加组件），则无需此集成。该应用会将您的 IP 更新到 Duck DNS。
:::

## 此集成的用途

- 让您的 Duck DNS 子域名自动与您的公网 IP 保持同步。
- 更新 ACME DNS-01 挑战，以实现自动 SSL 证书验证。

## 前提条件

要设置此集成，您需要您的 Duck DNS 子域名和令牌。您可以在登录后的 [Duck DNS 主页](https://www.duckdns.org) 上找到这些信息。如果您还没有账户，请使用您偏好的方式（例如 GitHub 或 Google）注册，然后创建一个新的子域名。

## 配置

要将 Duck DNS service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=duckdns)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=duckdns) 按钮。

- 搜索 **Duck DNS** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

### 配置参数

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 数据更新

此集成每 5 分钟将您的公网 IP 与您的 Duck DNS 子域名同步一次。

## 已知限制

- Duck DNS 的错误信息无法明确指示身份验证失败。如果您重新创建了令牌，请确保使用新令牌更新您的 Duck DNS 配置条目。
- 此集成会定期更新您的 Duck DNS 子域名，而不是持续监控您的公网 IP。长时间断网后，更新间隔会增加以减少不必要的请求。一旦您的互联网连接恢复，您的子域名可能需要长达 30 分钟才能反映您当前的 IP。

## 故障排除

**Duck DNS** 集成依赖有效的互联网连接来更新您子域名的 DNS 记录。如果遇到问题，请确认您的网络连接稳定且 Duck DNS 服务可访问。此外，Duck DNS 服务本身也可能出现停机，无论是意外停机还是计划维护。

无论如何，在报告问题时，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，重启集成，一旦问题再次出现，立即停止调试日志（*调试日志文件将自动开始下载*）。

## 移除集成

此集成可以通过以下步骤移除：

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

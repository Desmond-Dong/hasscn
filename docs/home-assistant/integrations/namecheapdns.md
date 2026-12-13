---
title: Namecheap DynamicDNS
ha_release: 0.56
ha_domain: namecheapdns
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_integration_type: service
ha_category:
  - Routers & network
ha_iot_class: Cloud Push
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@tr4nt0r'
description: 让您的 Namecheap 动态 DNS 保持最新 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Namecheap DynamicDNS

通过 **Namecheap DynamicDNS** 集成，您可以自动更新托管在 Namecheap 的 [FreeDNS](https://www.namecheap.com/store/domains/freedns/) 或 [PremiumDNS](https://www.namecheap.com/security/premiumdns/) 服务上的动态 DNS 记录。

## 前提条件

在设置该集成之前，您需要准备以下要素：

 - 拥有一个 [Namecheap 账户](https://ap.www.namecheap.com/)。
 - 您要更新的 **主机**（`@` 表示更新根域名）和 **域名**，以及该域名的 **动态 DNS 密码**。您可以在 [Namecheap 账户](https://ap.www.namecheap.com/) 中的 **Domain List** > **Manage** > **Advanced DNS** > **Dynamic DNS** 下找到动态 DNS 密码。

## 关于 Namecheap

[Namecheap](https://www.namecheap.com/) 是一家域名注册商和网站托管服务提供商，为在 Namecheap 及其他注册商注册的域名提供免费和付费的 DNS 服务，包括动态 DNS 更新服务。

## 配置

要将 Namecheap DynamicDNS service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=namecheapdns)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=namecheapdns) 按钮。

- 搜索 **Namecheap DynamicDNS** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

### 配置参数

更多操作说明，请参阅 Namecheap 的 [How do I set up a Host for Dynamic DNS?](https://www.namecheap.com/support/knowledgebase/article.aspx/43/11/how-do-i-set-up-a-host-for-dynamic-dns) 指南。

## 数据更新

该集成每 5 分钟将您的公网 IP 同步到您的（子）域名的 DNS 记录中。

## 已知限制

- Namecheap 仅支持更新 IPv4 地址。
- 该集成会定期更新您的（子）域名的 DNS 记录，而不是持续监控您的公网 IP。

## 故障排除

**Namecheap DynamicDNS** 集成依赖有效的互联网连接来更新您的（子）域名的 DNS 记录。如果遇到问题，请确认您的网络连接稳定，并且 Namecheap DynamicDNS 服务可以访问。此外，Namecheap DynamicDNS 服务本身也可能出现停机，无论是意外故障还是计划内维护。

无论如何，在报告问题之前，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，重启该集成，一旦问题再次出现，立即停止调试日志（*调试日志文件将自动开始下载*）。

## 移除集成

按照以下步骤可以移除该集成：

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

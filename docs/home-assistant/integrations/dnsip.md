---
title: DNS IP
ha_release: 0.40
ha_domain: dnsip
ha_integration_type: service
ha_category:
  - Routers & network
ha_iot_class: Cloud Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@gjohansson-ST'
ha_platforms:
  - diagnostics
  - sensor
description: 有关如何将 DNS IP 传感器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# DNS IP

**DNS IP** 集成 会将以 DNS 解析方式（每 2 分钟）获取的 IP 地址作为其值公开。它会根据解析器的可访问性，以单独的传感器分别提供 IPv4 和 IPv6 查询。

1. 使用默认值启用 集成 时，它会使用主机名 `myip.opendns.com` 查询 [OpenDNS](https://www.opendns.com/) 名称服务器，该主机名将解析为你的外部/公共 IP 地址。
2. 如果指定 `hostname`，则会执行常规 DNS 查询，为你提供该主机名解析到的 IP。如果你的主机名解析到多个 IP 地址，则最低的 IP 将作为状态返回。前 10 个 IP 将按升序在 `ip_addresses` 属性中返回。

## 配置

要将 DNS IP service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=dnsip)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=dnsip) 按钮。

- 搜索 **DNS IP** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`主机`**：要解析为其 IP 地址的目标主机名。
- **`解析器`**：通过指定 IPv4（例如 `1.1.1.1`）或 IPv6 地址（例如 `2606:4700:4700::1111`）来覆盖默认 DNS 解析器
- **`端口`**：覆盖默认 DNS 端口（`53`）。可用于绕过本地 DNS 过滤或重定向。

集成设置完成后，可通过调整其选项来修改解析器和端口：

## 选项

要为 DNS IP 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 DNS IP 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此服务的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/service-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

## 数据获取与限制

解析 IP 地址每两分钟执行一次。

如果由于连接问题或其他错误而无法解析 IP 地址，则会重试 3 次，然后变为不可用。

## 故障排除

此服务依赖互联网连接，并且所选的**解析器**可用。

- 开启调试日志并检查日志。
- 使用任何可用的命令行工具或网站手动测试解析主机名。
- 手动重新加载集成。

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

---
title: LibreNMS
ha_release: 2026.9
ha_domain: librenms
ha_integration_type: service
ha_category:
  - Monitoring
ha_iot_class: Local Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@mib1185'
ha_platforms:
  - binary_sensor
  - diagnostics
  - sensor
description: 将 LibreNMS 实例集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# LibreNMS

此集成允许您将 [LibreNMS](https://www.librenms.org/) 实例添加到 Home Assistant。

## 前提条件

您需要为您的 LibreNMS 实例[获取 API 密钥（token）](https://docs.librenms.org/API/#tokens)。

## 配置

要将 LibreNMS service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=librenms)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=librenms) 按钮。

- 搜索 **LibreNMS** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`URL`**：您的 LibreNMS 实例的 URL。例如 `https://librenms.example.com`。
- **`API key`**：用于连接到您的 LibreNMS 实例的用户账户的 API 密钥。
- **`Verify SSL certificate`**：当使用 SSL 加密连接到您的 LibreNMS 实例时，是否验证 SSL 证书。

## 数据更新

该集成每 60 秒轮询一次数据。

## 二进制传感器

将创建以下二进制传感器实体（entity）。

| 实体 | 描述 | 默认启用 |
| --- | --- | --- |
| **Status** | 显示设备是否已连接的状态 | ✅ |

## 传感器

将创建以下传感器实体。

| 实体 | 描述 | 默认启用 |
| --- | --- | --- |
| **Database version** | 显示 LibreNMS 实例所使用的数据库版本 | ❌ |
| **NetSNMP version** | 显示 LibreNMS 实例所使用的 NetSNMP 客户端版本 | ❌ |
| **PHP version** | 显示 LibreNMS 实例所使用的 PHP 版本 | ❌ |
| **RRDTool version** | 显示 LibreNMS 实例所使用的 RRDTool 版本 | ❌ |
| **Python version** | 显示 LibreNMS 实例所使用的 Python 版本 | ❌ |
| **Total device count** | 显示 LibreNMS 实例监控的设备总数 | ✅ |

## 故障排除

在报告问题时，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，重启该集成，待问题再次出现后，再次禁用调试日志（调试日志将自动开始下载）。如果可能，还请下载[诊断](/home-assistant/integrations/diagnostics/)数据，并在您的问题报告中同时附上调试日志和诊断数据。

## 已知限制

没有已知的限制。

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

如果您不再使用该 API 密钥，可以从您的 LibreNMS 实例中将其删除。

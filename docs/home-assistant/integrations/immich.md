---
title: Immich
ha_release: 2025.6
ha_domain: immich
ha_integration_type: service
ha_category:
  - Documents & photos
ha_iot_class: Local Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@mib1185'
ha_platforms:
  - diagnostics
  - sensor
  - update
description: 将 Immich 用户账户集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Immich

此集成允许将 [Immich](https://immich.app/) 用户账户添加到 Home Assistant。

## 前提条件

您需要在 Immich 实例中为您的用户账户[获取 API 密钥](https://immich.app/docs/features/command-line-interface#obtain-the-api-key)。

### API 密钥权限

创建 API 密钥时，请启用以下权限。如果没有这些权限，集成可能无法正常工作。“仅限管理员”的权限仅在您的 API 密钥属于管理员用户时可用。

- `asset.download`
- `asset.upload`
- `asset.read`
- `asset.view`
- `album.read`
- `albumAsset.create`
- `person.read`
- `server.about`
- `server.statistics`（_仅限管理员_）
- `server.storage`
- `server.versionCheck`
- `tag.read`
- `user.read`

:::important
在 Immich 服务器版本 1.138.0 之前，您的 API 密钥需要 `all` 权限。
:::

## 配置

要将 Immich service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=immich)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=immich) 按钮。

- 搜索 **Immich** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`URL`**：您的 Immich 实例的 URL。（_例如 `https://immich.example.com`_）。
- **`API key`**：用于连接您的 Immich 实例的用户账户的 API 密钥。
- **`Verify SSL certificate`**：当使用 SSL 加密连接到您的 Immich 实例时，是否验证 SSL 证书。

## 数据获取

该集成每 60 秒轮询一次数据。

## 媒体来源

为您的 [Immich](https://immich.app/) 相册提供了[媒体来源](/home-assistant/integrations/media_source/)。它仅显示您拥有的或与您共享的资源。如果您在 Home Assistant 中有多个 Immich 集成（_每个 Immich 用户对应一个集成_），则仅显示该特定用户的资源。资源按相册、人物和标签分组。

### 搜索

搜索不是简单的文件名搜索。它是上下文相关的，需要在您的 Immich 服务器上启用[智能搜索](https://docs.immich.app/features/searching)功能。由于它具有上下文感知能力，结果取决于您从哪里开始搜索。例如，从相册概览开始搜索将仅返回相册中的资源，而从特定人物的概览开始搜索将仅返回与该人物相关的资源。

## 传感器

将创建以下传感器。其中一些需要 API 密钥具有管理员权限。

| 实体 | 描述 | 默认启用 |
| --- | --- | --- |
| **Disk size** | 磁盘总大小 | ✅ |
| **Disk available** | 磁盘可用空间 | ✅ |
| **Disk used** | 磁盘已用空间 | ❌ |
| **Disk usage** | 磁盘使用率（百分比） | ❌ |
| **Photos count** | 已存储照片的数量（_仅限管理员_） | ✅ |
| **Videos count** | 已存储视频的数量（_仅限管理员_） | ✅ |
| **Disk used by photos** | 照片占用的磁盘空间（_仅限管理员_） | ❌ |
| **Disk used by videos** | 视频占用的磁盘空间（_仅限管理员_） | ❌ |

## 更新实体

将创建一个更新实体，用于通知有新的 Immich 服务器版本可用（_需要 Immich 服务器 v1.134.0_）。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 故障排除

无论如何，在报告问题时，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，重启集成，并在问题再次出现时立即停止调试日志（_调试日志文件将自动开始下载_）。此外，如果仍然可行，请同时下载[诊断](/home-assistant/integrations/diagnostics/)数据。如果您已收集调试日志和诊断数据，请在问题报告中一并提供。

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

如果 API 密钥不再使用，您可以从您的 Immich 实例中将其删除。

---
title: Karakeep
ha_release: 2026.8
ha_domain: karakeep
related:
  - url: https://karakeep.app/
  - title: Karakeep
  - url: https://docs.karakeep.app/
  - title: Karakeep 文档
ha_integration_type: service
ha_category:
  - Documents & photos
ha_iot_class: Local Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@sli-cka'
ha_platforms:
  - sensor
description: 将 Karakeep 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Karakeep

**Karakeep** 集成 允许您将 [Karakeep](https://karakeep.app/) 实例连接到 Home Assistant，并监控书签统计信息。

Karakeep 是一项可自托管的书签和稍后阅读服务，用于保存、整理和标记链接、笔记、图片及其他内容。

## 前提条件

要使用此集成，您需要：

- 一个 Home Assistant 可以访问的、正在运行的 Karakeep 实例。
- 一个 Karakeep API 密钥。

<details>
<summary>创建 API 密钥</summary>

1. 登录您的 Karakeep 实例。
2. 前往 **Settings**（设置）> **API Keys**（API 密钥）。
3. 创建一个新的 API 密钥。
4. 如果您的 Karakeep 实例版本为 `0.32.0` 或更高，并且使用了细粒度权限范围（scope），请为该 API 密钥授予 **User account**（用户账户）> **read**（读取）权限范围。
5. 复制该 API 密钥，并在 Home Assistant 的设置过程中使用它。

</details>

## 配置

要将 Karakeep service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=karakeep)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=karakeep) 按钮。

- 搜索 **Karakeep** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`URL`**：您的 Karakeep 实例的 URL，例如 `https://karakeep.example.com`。
- **`API key`**：用于连接到您的实例的 Karakeep API 密钥。
- **`Verify SSL certificate`**：是否验证您的 Karakeep 实例的 SSL 证书。如果您的实例使用自签名证书，请禁用此选项。

## 支持的功能

Karakeep 集成为账户统计信息提供传感器。当您的实例运行 `0.29.0` 或更高版本时，Karakeep 服务器版本会显示在该集成的设备页面上。

### 传感器

对于每个配置项，该集成会创建以下 传感器：

- **Bookmarks**（书签）：Karakeep 中的书签数量。
- **Favorites**（收藏）：收藏书签的数量。
- **Archived**（已归档）：已归档项目的数量。
- **Highlights**（高亮）：高亮标注的数量。
- **Lists**（列表）：列表的数量。
- **Tags**（标签）：标签的数量。

## 数据更新

Karakeep 集成每 5 分钟通过 轮询 从您的 Karakeep 实例获取统计信息。

## 故障排除

### 无法连接到 Karakeep

#### 症状：“无法连接”

在设置过程中，Home Assistant 无法访问 Karakeep 实例。

#### 解决方法

1. 确保 URL 包含 `http://` 或 `https://`。
2. 确保 Home Assistant 可以通过网络访问 Karakeep 实例。
3. 检查是否有反向代理、防火墙或 TLS 证书问题阻止了 Home Assistant 的访问。

### 设置过程中身份验证失败

#### 症状：“身份验证无效”

在设置过程中，Home Assistant 报告所提供的 API 密钥无效。

#### 解决方法

请确认 API 密钥已正确复制，并且在 Karakeep 中仍然有效。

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

如果您不再使用该 API 密钥，可以将其从您的 Karakeep 实例中删除。

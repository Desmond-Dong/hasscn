---
title: Pterodactyl
ha_release: 2025.4
ha_domain: pterodactyl
ha_integration_type: service
ha_category:
  - Gaming
ha_iot_class: Local Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@elmurato'
ha_platforms:
  - binary_sensor
  - button
  - sensor
description: 将 Pterodactyl 服务器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Pterodactyl

[Pterodactyl](https://www.pterodactyl.io) 是一个游戏服务器管理面板，旨在简化游戏服务器的管理。它提供了用户友好的界面，允许用户通过单个仪表盘管理多个游戏服务器，支持 Minecraft 等热门游戏。其主要功能包括直观的基于 Web 的控制面板、自动化服务器安装、实时服务器监控、计划备份等。每个游戏服务器都运行在隔离的 Docker 容器中，确保安全性和稳定性。

Pterodactyl 集成允许您从 Home Assistant 监控和控制 Pterodactyl 服务器上的游戏服务器。

## 使用场景

- 检查您的游戏服务器是否正在运行。
- 跟踪 CPU、内存和磁盘等资源使用情况随时间的变化。
- 启动、停止或重启您的游戏服务器。

## 前提条件

要访问您的 Pterodactyl 服务器，需要一个账户 API 密钥。请按照以下步骤创建一个新的密钥：

1. 访问您的 **Pterodactyl Panel** 并使用您的用户账户登录。
2. 在主仪表盘中，选择右上角的您的**用户名**或**个人资料图标**，然后选择 **API Credentials**。
3. 输入一个**描述**以标识该密钥（例如，`Home Assistant`）。
4. 可选：指定**允许的 IP** 以限制该密钥的使用范围（留空表示允许所有 IP）。
5. 选择 **Create**。面板将生成并显示您的新账户 API 密钥。
6. 立即复制**账户 API 密钥**并妥善保存。离开该页面后您将无法再次查看它。

:::important
Pterodactyl 有两种不同类型的 API 密钥：账户（Account）密钥和应用程序（Application）密钥。不支持应用程序 API 密钥，需要使用如上所述的账户 API 密钥。
:::

## 配置

要将 Pterodactyl service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=pterodactyl)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=pterodactyl) 按钮。

- 搜索 **Pterodactyl** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

在设置过程中，系统会提示您输入服务器的 **URL** 和**账户 API 密钥**。

- **`URL`**：您的 Pterodactyl 服务器的 URL，包括协议（`http://` 或 `https://`）以及可选的端口号。例如：`http://192.168.0.123:8080`
- **`Account API key`**：用于访问您的 Pterodactyl 服务器的账户 API 密钥（参见前提条件）。

## 支持的功能

此集成为您的 Pterodactyl 服务器上的每个游戏服务器提供以下实体（entity）。

### 二进制传感器

- 状态：`Running` 或 `Not running`
- 已暂停：`On` 或 `Off`

### 按钮

- 启动服务器
- 停止服务器
- 重启服务器

还提供以下按钮，但[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)：

- 强制停止服务器

:::warning
使用**强制停止**将立即终止服务器，并可能导致游戏服务器文件损坏。
:::

:::note
当服务器被暂停时，所有按钮均不可用。
:::

### 传感器

- CPU 利用率
- 内存使用量
- 磁盘使用量
- 运行时间

还提供以下传感器，但默认禁用：

- CPU 限制
- 内存限制
- 磁盘限制
- 网络入站
- 网络出站

## 数据更新

此集成每 60 秒轮询一次您的 Pterodactyl 服务器上的每个游戏服务器。如果对某个游戏服务器的请求失败，所有游戏服务器的实体都将变为不可用，直到刷新成功。

## 移除集成

此集成遵循标准的集成移除流程，无需额外的步骤。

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

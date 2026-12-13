---
title: SFTP Storage
ha_release: 2025.10
ha_domain: sftp_storage
related:
  - docs: /common-tasks/general/backups/
  - title: 备份
  - docs: /more-info/backup-emergency-kit/
  - title: 备份应急工具包
ha_integration_type: service
ha_category:
  - NAS & servers
ha_iot_class: Local Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@maretodoric'
description: 允许将通过备份系统创建的备份存储到远程 SFTP 主机上。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# SFTP Storage

**SFTP Storage** 集成 集成与核心的[备份（Backup）](/home-assistant/integrations/backup)集成协同工作。当您在[备份（Backup）](/home-assistant/integrations/backup)集成设置的**位置**部分启用 **SFTP Storage** 后，Home Assistant 会自动将手动和自动备份存储到您的远程 SSH/SFTP 服务器上。

要了解如何创建和恢复备份，请参阅[常见任务](/home-assistant/common-tasks/general/backups/)下的备份部分。

## 配置

要将 SFTP Storage service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sftp_storage)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sftp_storage) 按钮。

- 搜索 **SFTP Storage** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**（`string`，必需）：要连接的 SSH/SFTP 服务器的主机名或 IP 地址。
- **`Port`**（`integer`，必需，默认 `22`）：SSH/SFTP 服务器的端口。通常为 22。
- **`Username`**（`string`，必需）：用于身份验证的用户名。
- **`Password`**（`string`，必需）：用于身份验证的密码。请提供此项或 `Private Key File`。
- **`Private Key File`**（`selector`，必需）：上传用于身份验证的私钥文件。该密钥不能使用密码短语保护。请提供此项或 `Password`。
- **`Remote path`**（`string`，必需）：上传备份的远程路径。该目录必须已存在，且 `Username` 中提供的用户必须对其具有写入权限。

如果同时提供了 `Password` 和 `Private Key File`，服务将首先尝试使用私钥登录，如果私钥身份验证失败，则回退到基于密码的身份验证。

## 移除集成

此集成遵循标准的集成移除流程，无需执行额外步骤。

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

- 移除集成后，存储在远程服务器上的所有 Home Assistant 备份不会被自动删除。您需要手动从远程文件系统中删除它们。

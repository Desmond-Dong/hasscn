---
title: IDrive e2
ha_release: 2026.3
ha_domain: idrive_e2
ha_integration_type: service
ha_category:
  - Cloud & developer tools
ha_iot_class: Cloud Push
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@patrickvorgers'
description: 关于如何设置 IDrive e2 存储桶以用作备份位置的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# IDrive e2

**IDrive e2** 集成 允许你将 [IDrive e2](https://www.idrive.com/s3-storage-e2/) 存储桶与 Home Assistant 备份功能配合使用。

## 前提条件

在配置此集成之前，你需要准备你的 IDrive e2 账户。这包括创建一个用于存储备份的存储桶，以及一个对该存储桶具有权限的访问密钥。

<details>
<summary>创建一个新的 IDrive e2 存储桶</summary>

1. 登录 [IDrive e2 管理控制台](https://app.idrivee2.com/dashboard/)。
2. 按照 iDrive 文档中[创建存储桶](https://www.idrive.com/s3-storage-e2/videos)的步骤操作。
3. 当提示定义存储桶名称时，请确保其唯一：**名称**（例如 `home-assistant-backups-123456`）。
4. 调整设置时：
   - **存储桶中的文件为私有**：默认启用。建议保持启用。
   - **版本控制**（可选）：允许你在 Home Assistant 删除备份后恢复它们，但*可能会增加存储成本*。禁用此项可根据保留设置允许永久删除。
5. 记下存储桶名称和区域。你稍后会用到它们。

</details>

<details>
<summary>创建一个访问密钥</summary>

要创建一个可访问该存储桶的访问密钥：

1. 登录 [IDrive e2 管理控制台](https://app.idrivee2.com/dashboard/)。
2. 按照 iDrive 文档中[创建访问密钥](https://www.idrive.com/s3-storage-e2/videos)的步骤操作。
3. 当提示定义名称时，请使其具有描述性（例如 `home-assistant-backup`）。
4. 调整设置时：
   - **访问密钥过期**：默认禁用。建议保持禁用。
   - **访问权限**：读取和写入（默认）。
     - **允许删除对象**：默认启用。建议保持启用。
     - **允许删除存储桶**：*禁用此选项*（不勾选）。
5. 将访问密钥分配给你之前创建的存储桶。
6. 记下 **Access key id** 和 **Secret access key**。在 Home Assistant 中配置此集成时你会用到它们。

</details>

:::note
- 避免使用权限超出必要范围的凭据。
- 通过将凭据限制到特定的存储桶，你可以降低风险并帮助保持你的 IDrive e2 账户安全。
:::

## 配置

要将 IDrive e2 service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=idrive_e2)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=idrive_e2) 按钮。

- 搜索 **IDrive e2** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Access key id`**：你的 IDrive e2 账户的访问密钥 ID。
- **`Secret access key`**：你的 IDrive e2 账户的秘密访问密钥。
- **`Bucket name`**：用于存储备份的 IDrive e2 存储桶名称。存储桶必须已存在，并且可由提供的凭据写入。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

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

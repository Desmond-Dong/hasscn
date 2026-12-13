---
title: Backblaze B2
ha_release: 2025.12
ha_domain: backblaze_b2
ha_integration_type: service
ha_category:
  - Cloud & developer tools
ha_iot_class: Cloud Push
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@ElCruncharino'
ha_platforms:
  - diagnostics
description: 有关如何设置 Backblaze B2 存储桶以用作备份位置的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Backblaze B2

**Backblaze** 集成 集成（integration）使您可以在 Home Assistant 中使用 [Backblaze B2](https://www.backblaze.com/cloud-storage) 存储桶作为备份位置。

## 前提条件

此集成需要一个已存在的 B2 存储桶以及一个有权访问该存储桶的应用程序密钥（application key）。建议创建一个仅能访问所需存储桶和前缀（如需要）的密钥。

<details>
<summary>创建一个新的 B2 存储桶</summary>

1. 登录 [Backblaze 控制台](https://secure.backblaze.com/b2_buckets.htm)。
2. [创建一个存储桶](https://www.backblaze.com/docs/cloud-storage-create-and-manage-buckets)。
   - 选择一个唯一的**存储桶名称**（例如 `home-assistant-backups-123456`）。
   - 记下存储桶名称——稍后需要用到。
3. 调整设置：
   - **将存储桶设为私有**：默认启用，建议保持。
   - **加密**：这会启用 Backblaze 的服务器端加密。它与 Home Assistant 的备份加密是相互独立的。此项为可选。如果 Home Assistant 备份已配置为使用加密，则可以禁用此选项。

</details>

<details>
<summary>创建应用程序密钥</summary>

要创建一个可以访问该存储桶的应用程序密钥：

1. 在侧边栏中转到 [**Application Keys**](https://secure.backblaze.com/app_keys.htm)。
2. [创建一个新的应用程序密钥](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)。
   - 使用类似 `home-assistant-backup` 的名称。
   - 通过在 **Choose a bucket** 下拉菜单中选择存储桶来限制访问范围。
   - 访问类型应为 **Read and Write**。
   - **Allow List All Bucket Names** 可以不勾选。
   - 或者，如果您想将备份保存到存储桶内的特定文件夹中，可以将密钥限制为特定前缀（例如 `home-assistant-backups`）。
3. 保存 **Key ID** 和 **Application Key**。在 Home Assistant 中设置 Backblaze 集成时需要用到它们。

</details>

:::note
通过将凭据限制为特定存储桶，您可以降低风险，并有助于保障 Backblaze 账户的安全。
:::

## 配置

要将 Backblaze B2 service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=backblaze_b2)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=backblaze_b2) 按钮。

- 搜索 **Backblaze B2** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Key ID`**：您的 Backblaze 账户的访问密钥 ID。
- **`Application Key`**：您的 Backblaze 账户的应用程序密钥。
- **`Bucket Name`**：用于存储备份的存储桶名称。该存储桶必须已存在，并且所提供的凭据对其具有写入权限。
- **`Prefix`**：备份的可选前缀。如果您想将备份存储在存储桶内的特定文件夹中，这会很有用。

## 备份计划

此集成不会按照自己的计划进行备份。Home Assistant 每次在创建备份并将该存储桶作为位置时，都会将备份上传到您的存储桶。该位置会列在您的存储桶名称下方。

要按计划进行备份，请[设置自动备份](/home-assistant/common-tasks/general/backups/#setting-up-an-automatic-backup-process)并[启用该存储桶作为自动备份的位置](/home-assistant/common-tasks/general/backups/#to-define-the-backup-location-for-automatic-backups)。您也可以在[创建手动备份](/home-assistant/common-tasks/general/backups/#creating-a-manual-backup)时选择它。

## 故障排除

### 密钥过期

如果应用程序密钥过期，您需要创建一个新密钥并更新 Home Assistant 中的集成。

### 由于存储桶前缀不唯一导致文件被覆盖

如果您设置了前缀，所有备份都将存储在存储桶中该前缀之下。请确保该前缀是唯一的，以避免覆盖其他文件。更改前缀不会移动已有的备份。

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

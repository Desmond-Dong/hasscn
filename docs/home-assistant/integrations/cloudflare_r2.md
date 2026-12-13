---
title: Cloudflare R2
ha_release: 2026.2
ha_domain: cloudflare_r2
ha_integration_type: service
ha_category:
  - Cloud & developer tools
ha_iot_class: Cloud Push
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@corrreia'
description: 有关如何设置 Cloudflare R2 存储桶以用作备份位置的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Cloudflare R2

**Cloudflare R2** 集成 集成允许您将 [Cloudflare R2](https://www.cloudflare.com/developer-platform/products/r2/) 存储桶与 Home Assistant Backups 一起使用。

## 前提条件

此集成需要一个现有的 R2 存储桶以及对该存储桶的管理员访问权限，以便您可以创建 Secret Access Key。

<details>
<summary>创建一个新的 Cloudflare R2 存储桶</summary>

1. 登录您的 [Cloudflare Dashboard](https://dash.cloudflare.com/)。
2. 在侧边栏中，前往 **Storage & databases**，点击 **R2 object storage**，然后点击 **Overview**。
3. 选择 **+ Create bucket**。
4. 选择一个唯一的 **Bucket name**，例如 `home-assistant-backups-123456`。
5. 选择您偏好的[位置](https://developers.cloudflare.com/r2/reference/data-location/)。
6. 选择您偏好的[存储类](https://developers.cloudflare.com/r2/buckets/storage-classes/#set-default-storage-class-for-buckets)（Standard 即可，因为 Infrequent Access 仍处于测试阶段）
7. 选择 **Create bucket**。

记下存储桶名称——稍后您会需要它。

</details>

<details>
<summary>创建 API Token/Secret Key</summary>

要创建一个可以访问 R2 存储桶的新 Secret Key：

1. 返回 **R2 object storage > Overview** 页面。
2. 点击 **Manage API Tokens**。
3. 点击 **Create User API token**。
4. 为其命名，例如 `Home Assistant Backup`。
5. 勾选 **Object Read & Write**。
6. 选择 **Apply to specific buckets only**，并选择您之前创建的存储桶，例如 `home-assistant-backups-123456`。
7. 不要改动其他选项，点击 **Create User API Token**。
8. 保存 **Access Key ID**、**Secret Access Key** 以及 **S3 endpoint**——在 Home Assistant 中设置 Cloudflare R2 集成时您会需要这些信息。

</details>

:::note
- 避免使用权限超出所需范围的凭据和 API Key。
- 将凭据限制在特定存储桶上，可以降低风险，并有助于保障您的 Cloudflare 账户安全。
:::

## 配置

要将 Cloudflare R2 service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=cloudflare_r2)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=cloudflare_r2) 按钮。

- 搜索 **Cloudflare R2** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Access key ID`**：用于连接 Cloudflare R2 的访问密钥 ID。
- **`Secret access key`**：用于连接 Cloudflare R2 的秘密访问密钥。请参阅 [Cloudflare 文档](https://developers.cloudflare.com/r2/api/tokens/)
- **`Bucket name`**：用于存储备份的 R2 存储桶名称。存储桶必须已存在，并且所提供的凭据对其具有写入权限。
- **`Endpoint URL`**：Cloudflare R2 兼容 S3 的端点。
- **`Folder prefix`**：存储桶内的可选文件夹路径。例如，`backups/homeassistant`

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

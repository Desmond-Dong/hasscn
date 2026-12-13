---
title: Azure Storage
ha_release: 2025.3
ha_domain: azure_storage
ha_integration_type: service
ha_category:
  - Cloud & developer tools
ha_iot_class: Cloud Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@zweckj'
description: 关于如何设置 Azure 存储账户以配合备份使用的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Azure Storage

此集成允许您使用 [Azure 存储账户](https://learn.microsoft.com/en-us/azure/storage/common/storage-account-overview)来配合 Home Assistant 备份使用。

## 配置

要将 Azure Storage service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=azure_storage)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=azure_storage) 按钮。

- 搜索 **Azure Storage** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Storage account name`**：存储账户的名称。仅名称，无需其他内容。
- **`Container name`**：用于存储备份的 Blob 容器名称。如果该容器不存在，将会被创建。默认为 `hass-backups`。
- **`Storage account key`**：两个存储账户密钥之一。用于对存储账户进行身份验证

## 已知限制

- 目前仅支持默认 URL 为 `storageaccountname.blob.core.windows.net` 的存储账户
- 由于仅支持基于密钥的身份验证，因此必须在您的存储账户中启用该功能。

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

## 故障排除

<details>
<summary>Authentication failure</summary>

请检查您的存储账户是否允许 [`Shared Key` 访问](https://learn.microsoft.com/en-us/azure/storage/common/shared-key-authorization-prevent?tabs=portal#remediate-authorization-via-shared-key)。

</details>

<details>
<summary>DNS Error</summary>

您可能会遇到 `aiodns.error.DNSError: (4, 'Domain name not found')` 错误。

要解决此问题：

1. 在 Home Assistant 中导航至 **设置 → 系统 → 网络 → DNS 服务器**
2. 手动将备用 DNS 服务器设置为 `1.1.1.1`（Cloudflare）和 `8.8.8.8`（Google）（或您偏好的其他服务器）。这样 Home Assistant 就能成功解析 Azure 的域名。
3. 重启 Home Assistant 以使新设置生效。

</details>

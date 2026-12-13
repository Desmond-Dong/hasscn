---
title: OneDrive for Business
ha_release: 2026.3
ha_domain: onedrive_for_business
related:
  - docs: /common-tasks/general/backups/
  - title: 备份
ha_integration_type: service
ha_category:
  - Cloud & developer tools
ha_iot_class: Cloud Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@zweckj'
ha_platforms:
  - diagnostics
  - sensor
description: 有关如何设置 OneDrive for Business 以配合备份使用的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# OneDrive for Business

**OneDrive for Business** 集成 集成允许您使用 [OneDrive for Business](https://www.microsoft.com/microsoft-365/onedrive/online-cloud-storage) 来存储 [Home Assistant 备份](/home-assistant/common-tasks/general/backups/)。

备份加密默认启用，可以按照[备份文档](/home-assistant/common-tasks/general/backups/#to-define-the-backup-location-for-automatic-backups)中的说明将其禁用。

## 配置

要将 OneDrive for Business service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=onedrive_for_business)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=onedrive_for_business) 按钮。

- 搜索 **OneDrive for Business** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Tenant ID`**：集成所用账户所在的 Entra ID 租户的租户 ID。
- **`Client ID`**：集成所用的应用注册的应用程序 ID。
- **`Client secret`**：应用注册的应用程序密钥。
- **`Folder path`**：用于存储备份的文件夹路径。

## 选项

要为 OneDrive for Business 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 OneDrive for Business 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此服务的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/service-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

## 集成所需的权限

该集成将在您的 OneDrive 上请求以下权限才能正常工作：

- `Files.ReadWrite.All`：授予应用程序在您 OneDrive 的任何文件夹中读取和写入的权限。遗憾的是，与个人版 OneDrive 不同，OneDrive for Business 不支持 `Files.ReadWrite.AppFolder` 权限，因此这是最小可能的权限。
- `offline_access`：授予应用程序刷新其身份验证令牌的权限，无需您手动干预。
- `openid`：授予应用程序读取基本信息的权限，例如您是否拥有 OneDrive。

## 获取应用程序凭据

您需要按照[微软关于注册应用程序的指南](https://learn.microsoft.com/entra/identity-platform/quickstart-register-app?tabs=certificate)来创建您自己的客户端 ID 和密钥。

请确保在应用注册中配置以下设置：

- **Supported account types（支持的账户类型）**：选择 `Accounts in this organizational directory only`（推荐）、`Accounts in any organizational directory` 或 `Accounts in any organizational directory (Any Microsoft Entra ID tenant - Multitenant) and personal Microsoft accounts` 之一
- **Redirect URI（重定向 URI）**：类型：`Web`，URL：`https://my.home-assistant.io/redirect/oauth`

## 传感器

该集成提供以下传感器，每 5 分钟更新一次：

- **总可用存储空间**：您的驱动器的总大小（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）。
- **已用存储空间**：您已使用的存储空间量。
- **剩余存储空间**：驱动器中剩余的存储空间量。
- **驱动器状态**：根据剩余存储空间计算得出的驱动器状态。可能的值：`Normal`、`Nearing limit`、`Critical`、`Exceeded`。

:::note
处于 **驱动器状态** `Exceeded` 的驱动器将被自动冻结（即您无法再上传任何备份和文件），直到您释放出足够的存储空间。
:::

## 故障排除

目前我们没有任何已知的故障排除步骤，如果您发现问题，请创建文档 PR。谢谢！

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

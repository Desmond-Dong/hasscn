---
title: Folder
ha_release: 0.64
ha_domain: folder
ha_integration_type: service
ha_category:
  - Monitoring
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_config_flow: true
ha_platforms:
  - sensor
description: 关于如何在 Home Assistant 中监控文件夹大小和内容的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Folder

**文件夹**（Folder） 集成 会监控运行 Home Assistant 的系统上的文件夹。它会创建一个传感器，用于显示该文件夹中文件的总大小，因此例如可以在备份或录制文件夹变得过大时收到通知。

您可以多次添加同一个文件夹，每次使用不同的筛选器。例如，您可以在跟踪文件夹中所有文件总大小的同时，仅跟踪视频文件的大小。

## 前提条件

您要监控的文件夹必须位于 Home Assistant 允许访问的文件夹列表中。配置文件夹内的 `www` 文件夹和您的媒体文件夹默认允许访问。对于任何其他文件夹，请将其添加到 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)，并在添加集成之前重启 Home Assistant。

## 配置

要将 Folder service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=folder)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=folder) 按钮。

- 搜索 **Folder** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`文件夹路径`**：要监控的文件夹的完整路径，从根目录开始。例如，`/config` 或 `/media/recordings`。
- **`筛选器`**：仅统计与此模式匹配的文件。例如，`*.txt` 仅统计文本文件。该筛选器使用 [Unix shell 风格通配符](https://docs.python.org/3/library/glob.html)。默认值为 `*`，它会统计所有文件，但名称以点（`.`）开头的隐藏文件除外。

## 配置选项

添加集成后，您可以更改筛选器。要更改它，请转到 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，选择 **文件夹**，然后选择文件夹旁边的齿轮 [mdi:cog-outline]。

- **`筛选器`**：仅统计与此模式匹配的文件。例如，`*.txt` 仅统计文本文件。默认值为 `*`，它会统计所有文件，但名称以点（`.`）开头的隐藏文件除外。

## 支持的功能

您添加的每个文件夹都会显示为以该文件夹命名的服务。例如，`/media/recordings` 会显示为 **recordings**。

### 传感器

- **大小**：该传感器以文件夹命名，并显示该文件夹中与筛选器匹配的文件的总大小，单位为兆字节（MB）。

该传感器还具有以下属性：

- **路径**：受监控文件夹的路径。
- **筛选器**：所应用的筛选器。
- **文件数**：与筛选器匹配的文件数量。
- **字节数**：匹配文件的总大小，单位为字节。
- **文件列表**：匹配文件的路径列表。

## 数据更新

该集成每分钟检查一次文件夹。

## 已知限制

- 该集成不会自动查看子文件夹内部。仅当筛选器指向子文件夹中的文件时，才会包含这些文件，例如 `recordings/*.mp4`。与筛选器匹配的子文件夹会包含在 **文件数** 和 **文件列表** 中，但不计入大小。
- 文件数量非常多的文件夹会使 **文件列表** 属性变得很大，这可能会增加数据库的大小。

## 故障排除

### 症状：“Configured path is not in allowlist”

添加集成时，表单会显示消息“Configured path is not in allowlist”。

#### 描述

Home Assistant 无权访问您输入的文件夹。

#### 解决方法

1. 将该文件夹添加到 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。
2. 重启 Home Assistant。
3. 再次添加该集成。

### 症状：“Configured path is not a directory”或“Configured path is not readable”

添加集成时，表单会显示其中一条消息。

#### 描述

您输入的路径不存在、是文件而不是文件夹，或者 Home Assistant 没有读取它的权限。

#### 解决方法

1. 检查您输入的完整路径是否从根目录开始，例如 `/media/recordings`。
2. 检查该文件夹是否存在于运行 Home Assistant 的系统上。
3. 检查 Home Assistant 是否有读取该文件夹的权限。

## 移除集成

此集成遵循标准集成移除流程。无需额外步骤。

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

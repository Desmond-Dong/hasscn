---
title: Collection image
ha_release: 2026.9
ha_domain: collection_image
ha_integration_type: service
ha_category:
  - Helpers
  - Documents & photos
ha_iot_class: calculated
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@karwosts'
ha_platforms:
  - diagnostics
  - image
description: 在 Home Assistant 中设置 Collection image 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Collection image

**Collection image** 集成 集成（integration）会基于集成设置时选择的一个或多个[媒体源文件夹](/home-assistant/integrations/media_source)创建一个[图片实体（entity）](/home-assistant/integrations/image/)。系统会从所选文件夹中随机选择一张图片并显示在该图片实体中。
此图片实体可用于在前端图片卡片中显示动态图片，或作为动态视图背景。

## 配置

要将 Collection image service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=collection_image)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=collection_image) 按钮。

- 搜索 **Collection image** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Media`**：用于选择图片的媒体文件夹。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 使用示例

运行配置流程时，系统会提示你选择一个或多个媒体目录。该集成假定你已经设置了本地媒体源，或提供了媒体源的其他集成。在弹出的媒体浏览器中，前往包含你所需图片的文件夹。要选择文件夹，请在对话框顶部选择 **Pick** 选项。要完成配置流程，请选择 **Create**。例如，如果你选择了一个名为 **Family Pictures** 的文件夹，则会创建一个名为 `image.family_pictures_collection` 的新实体。此实体可以通过以下两种方式之一使用：

 - 像图片卡片这样的卡片可以直接使用该图片实体。在前端创建一个新卡片，在实体浏览器中找到你新的 `image` 实体。点击它并选择一个图片卡片，它将被放置到你的仪表盘上，显示集合中的一张随机图片。每当你调用针对此实体的 `shuffle` 服务时，都会选择一张新图片并自动更新仪表盘。你甚至可以为图片卡片设置点击动作，使其在点击时随机切换，这样每次点击卡片时都会切换到一张新图片（示例）：

```yaml
type: picture
image_entity: image.family_pictures_collection
tap_action:
  action: perform-action
  perform_action: collection_image.shuffle
  target:
    entity_id: image.family_pictures_collection
```

 - 另一种选择是将此图片实体用作仪表盘背景。在这种情况下，你不会直接定位该图片实体，而是在媒体浏览器中选择其对应的元素。在视图背景选项中，点击“从媒体中选择”以再次启动媒体浏览器。在这种情况下，请选择顶层的“Image”文件夹，其中会有一个名为“Family Pictures Collection”的项目。这也可以根据你选择的任何自动化或 UI 按钮进行动态随机切换。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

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

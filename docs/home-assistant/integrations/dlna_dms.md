---
title: DLNA Digital Media Server
ha_release: 2022.3
ha_domain: dlna_dms
ha_integration_type: service
ha_category:
  - Media & entertainment
  - NAS & servers
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@chishm'
ha_platforms:
  - diagnostics
description: 有关如何使用 Home Assistant 访问存储在 DLNA DMS 设备上的媒体的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# DLNA Digital Media Server

**DLNA 数字媒体服务器** 集成 允许您浏览并播放来自 [DLNA 数字媒体服务器](https://www.dlna.org/) 的媒体。已配置的 DMS 设备可作为 [媒体源](/home-assistant/integrations/media_source/) 使用，并可在媒体面板中浏览。

## 配置

要将 DLNA Digital Media Server service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=dlna_dms)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=dlna_dms) 按钮。

- 搜索 **DLNA Digital Media Server** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 重命名

DMS 设备的名称/标题与配置条目的标题相同。可以在“集成”配置页面上，通过三点菜单 [mdi:dots-vertical] 进行更改。

## 媒体源 URI

DLNA DMS 的媒体源 URI 形如 `media-source://dlna_dms/<source_id>/<media_identifier>`。

其中 `<source_id>` 是 DMS 设备名称的 slug 化形式。例如，“DLNA Server” 会变为 “dlna_server”。如果多个 DMS 设备具有相同的名称，其中一些设备的末尾会追加一个下划线和唯一编号，例如 “server”、“server_1” 或 “server_2”。

`<media_identifier>` 可以是以下三种形式之一：

- `path/to/file` 或 `/path/to/file`：通过内容目录的斜杠分隔路径。这必须指向一个唯一的媒体项。
- `:ObjectID`：冒号后跟服务器为对象分配的 ID。
- `?query`：问号后跟要搜索的查询字符串，语法请参见 [DLNA ContentDirectory SearchCriteria](https://openconnectivity.org/wp-content/uploads/2015/11/UPnP-av-ContentDirectory-v4-Service.pdf)（第 65 页的第 5.3.16 节 “A_ARG_TYPE_SearchCriteria” 以及第 269 页的第 D.5 节 “Searching”）。将使用找到的第一个结果。

浏览时生成的 URI 将采用上述 Object ID 形式。不过，这三种形式都可用于 [media_player.play_media](/home-assistant/integrations/media_player/#action-media_playerplay_media) 动作。

### 示例

使用路径 URI：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.living_room_tv
data:
  media_content_id: "media-source://dlna_dms/my_server/videos/favourites/Epic Sax Guy 10 Hours.mp4"
```

使用查询 URI：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.living_room_tv
data:
  media_content_id: 'media-source://dlna_dms/my_server/?dc:title="Big Buck Bunny"'
```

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

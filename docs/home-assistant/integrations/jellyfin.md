---
title: Jellyfin
ha_release: 2021.12
ha_domain: jellyfin
ha_integration_type: service
ha_category:
  - TV & streaming
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@RunC0deRun'
  - '@ctalkington'
ha_platforms:
  - diagnostics
  - media_player
  - remote
  - sensor
description: 关于如何将 Jellyfin 集成接入 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Jellyfin

**Jellyfin** 集成 集成将 [Jellyfin](https://jellyfin.org/) 服务器作为媒体源暴露在 Home Assistant 中。该集成已在 Jellyfin 服务器 10.6.4 及更高版本上测试通过。

## 配置

要将 Jellyfin service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=jellyfin)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=jellyfin) 按钮。

- 搜索 **Jellyfin** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`URL`**：Jellyfin 服务器的 URL。请提供完整的 URL，包括协议和可选的 webroot。例如 `https://media.example.com`、`http://10.1.1.100:8096` 或 `http://home.example.com/jellyfin`。
- **`Username`**：您想要获取其媒体库的 Jellyfin 用户。
- **`Password`**：所提供用户的密码。

## 选项

要为 Jellyfin 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 Jellyfin 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此服务的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/service-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

- **`Audio Codec`**：将音频编码编解码器设置为 Jellyfin API 支持的编解码器（aac、mp3、vorbis、wma）

## 实体

### 媒体播放器实体

此集成将连接到 Jellyfin 服务器的每个媒体会话设置为 Home Assistant 中的[媒体播放器](/home-assistant/integrations/media_player/)。这些实体显示媒体信息、播放进度和播放控制。

### 遥控器实体

此集成还会为每个客户端创建一个 `remote` 实体 实体，用于向其发送 [Jellyfin 遥控命令](https://github.com/jellyfin/jellyfin/blob/master/MediaBrowser.Model/Session/GeneralCommandType.cs)（如果客户端支持）。例如，可以使用以下脚本让客户端向右导航两次、向下导航一次，然后选中焦点项：

<details>
<summary>示例 YAML 配置</summary>

```yaml
script: |
  alias: "Jellyfin Remote Script"
  sequence:
    - action: remote.send_command
      target:
        entity_id: remote.jellyfin_client
      data:
        delay_secs: 1.5
        command:
          - MoveRight
          - MoveRight
          - MoveDown
          - Select
```

</details>

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

Jellyfin 媒体播放器实体还支持以下共享的[媒体播放器动作](/home-assistant/integrations/media_player/#list-of-actions)，具体取决于 Jellyfin 客户端的功能：

- [浏览媒体](/home-assistant/actions/media_player.browse_media/)
- [搜索媒体](/home-assistant/actions/media_player.search_media/)
- [播放指定媒体](/home-assistant/actions/media_player.play_media/)
- [播放媒体](/home-assistant/actions/media_player.media_play/)
- [暂停媒体](/home-assistant/actions/media_player.media_pause/)
- [播放/暂停媒体](/home-assistant/actions/media_player.media_play_pause/)
- [停止媒体](/home-assistant/actions/media_player.media_stop/)
- [跳转媒体](/home-assistant/actions/media_player.media_seek/)
- [设置媒体播放器音量](/home-assistant/actions/media_player.volume_set/)，如果客户端支持设置音量
- [调高媒体播放器音量](/home-assistant/actions/media_player.volume_up/)和[调低媒体播放器音量](/home-assistant/actions/media_player.volume_down/)，如果客户端支持设置音量
- [静音/取消静音媒体播放器](/home-assistant/actions/media_player.volume_mute/)，如果客户端支持静音和取消静音

Jellyfin 支持[播放指定媒体](/home-assistant/actions/media_player.play_media/)动作的 `next` 和 `add` 排队选项。`play` 和 `replace` 选项会替换当前播放队列，就像未设置 `enqueue` 一样。`media_content_type` 的选择对 Jellyfin 通常无关紧要，可以在此处提供任何字符串以通过验证。

要找到您想要播放的内容的 `media_content_id`，请使用[浏览媒体](/home-assistant/actions/media_player.browse_media/)和[搜索媒体](/home-assistant/actions/media_player.search_media/)动作浏览或搜索您的媒体库。

## Jellyfin 自动化示例

以下示例展示了您可以添加到自动化或脚本中以播放 Jellyfin 媒体的动作。请将 `media_content_id` 的值替换为您自己 Jellyfin 媒体库中的 ID。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：播放电影

在支持播放的 Jellyfin 客户端上播放一部电影。

- **动作**：播放指定媒体
  - **目标**：客厅（`media_player.living_room`）
  - **媒体内容 ID**：`a982a31451450daeda02c89952e6d7cf`
  - **媒体内容类型**：`movie`

<details>
<summary>播放电影的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: media_player.play_media
  target:
    entity_id: media_player.living_room
  data:
    media_content_id: a982a31451450daeda02c89952e6d7cf
    media_content_type: movie
```

</details>

</details>

### 自动化：将剧集加入队列

将一集电视剧添加到 Jellyfin 客户端的下一个播放。

- **动作**：播放指定媒体
  - **目标**：客厅（`media_player.living_room`）
  - **媒体内容 ID**：`5ae55567cae75c26671a0a6b027bdd5b`
  - **媒体内容类型**：`episode`
  - **排队**：下一个播放

<details>
<summary>将剧集加入队列的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: media_player.play_media
  target:
    entity_id: media_player.living_room
  data:
    media_content_id: 5ae55567cae75c26671a0a6b027bdd5b
    media_content_type: episode
    enqueue: next
```

</details>

</details>

## 已知限制

- 目前仅支持音乐、电影和电视剧媒体库。其他媒体库不会出现在媒体浏览器中。

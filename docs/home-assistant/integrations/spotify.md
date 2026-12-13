---
title: Spotify
ha_release: 0.43
ha_domain: spotify
ha_integration_type: service
ha_category:
  - Music & radio services
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@frenck'
  - '@joostlek'
ha_platforms:
  - diagnostics
  - media_player
description: 将 Spotify 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Spotify** 集成 让您可以从 Home Assistant 控制 Spotify 账户的播放，并浏览 [Spotify](https://www.spotify.com/) 媒体库。

## 前提条件

- 一个有效的 Spotify Premium 账户。自 2026 年 2 月起，Spotify 要求使用 Premium 账户才能访问开发者门户并创建应用程序。这意味着该集成仅适用于 Spotify Premium 账户。
- 一个支持 Spotify 的播放[源](#selecting-output-source)设备。
- 一个 Spotify 开发者应用程序。相关说明见下一步。

### 创建 Spotify 应用程序

为了让 Home Assistant 与 Spotify 通信，我们需要在 Spotify 开发者网站上创建一个应用程序。这将为您提供 Home Assistant 登录 Spotify 账户所需的 Spotify 应用程序凭据。

1. 如果之前使用_过时的_凭据将 Spotify 集成到了您的 Home Assistant 中，可能需要使用
   [![Open Home Assistant Application Credentials dashboard in your Home Assistant instance.](https://my.home-assistant.io/badges/application_credentials.svg)](https://my.home-assistant.io/redirect/application_credentials/) 移除这些旧的 Spotify 账户凭据。

2. 登录 [Spotify 开发者仪表盘](https://developer.spotify.com/dashboard)。

3. 选择右上角的 [**Create app**](https://developer.spotify.com/dashboard/create) 按钮。

    ![Spotify Developer Dashboard](/home-assistant/images/integrations/spotify/create-spotify-application.png)

4. 输入名称和描述；您可以随意使用任何您喜欢的名称和描述。

   - 将 _"Redirect URI"_ 设置为以下内容：

    `https://my.home-assistant.io/redirect/oauth`

    - 请复制并粘贴上面的确切 URL。您**不需要**更改它。

    ![Creating a Spotify Application](/home-assistant/images/integrations/spotify/create-spotify-application.png)

5. 选择 Web API。

6. 勾选同意相关要求的复选框，然后点击 **Save** 按钮以确认创建应用程序。

7. Spotify 现在会显示您刚创建的新应用程序。选择右上角的 **Settings** 按钮进行配置。

   ![Edit the Spotify Application settings](/home-assistant/images/integrations/spotify/edit-settings.png)

8. 在开始配置 Home Assistant 之前，我们需要获取 Home Assistant 所需的应用程序凭据。

   - 选择 **View client secret** 按钮以显示客户端密钥。

   ![Show the client secret of the Spotify Application](/home-assistant/images/integrations/spotify/show-client-secret.png)

9. _"Client ID"_ 和 _"Client secret"_ 是 Home Assistant 与 Spotify 通信所需的两项信息，也就是我们所说的：应用程序凭据。

   ![Get the application credentials from the Spotify Application](/home-assistant/images/integrations/spotify/application-credentials.png)

   - 在 Home Assistant 中进行 Spotify 集成设置的过程中，您将需要 _"Client ID"_ 和 _"Client secret"_。

现在您可以继续下一章节，在 Home Assistant 中配置 Spotify 集成。

<details>
<summary>我已手动禁用 My Home Assistant</summary>

如果您的安装中没有 [My Home Assistant](/home-assistant/integrations/my)，您可以改用 `<HOME_ASSISTANT_URL>/auth/external/callback` 作为重定向 URI。

`<HOME_ASSISTANT_URL>` 必须与配置/身份验证过程中使用的 URL 相同。

内部示例：`http://192.168.0.2:8123/auth/external/callback`、`http://homeassistant.local:8123/auth/external/callback`。"

</details>

## 配置

要将 Spotify service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=spotify)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=spotify) 按钮。

- 搜索 **Spotify** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 数据更新

该集成 轮询 至少每 30 秒一次。
如果正在播放的曲目将在 30 秒内结束，集成会在曲目结束后再次轮询以更新状态。

## 使用多个 Spotify 账户

此集成同时支持多个 Spotify 账户。您无需在 Spotify 开发者门户中创建另一个 Spotify 应用程序。多个 Spotify 账户可以关联到_同一个_ Spotify 应用程序。

您必须将这些账户添加到 Spotify 开发者门户中您应用程序的 **User Management** 部分。

要将其他 Spotify 账户添加到 Home Assistant，请前往 Spotify 网站，退出登录，然后仅重复[配置](#configuration)部分中的步骤。

## 选择输出源

要播放媒体，Spotify 首先需要选择一个用于音频输出的设备，即 `source`。

```yaml
# Example code to select an AV receiver as the output device
action: media_player.select_source
target:
  entity_id: media_player.spotify
data:
  source: "Denon AVR-X2000"
```

Spotify API 无法向其尚未知晓的设备发起播放。可用设备的源列表可以在 Spotify 媒体播放器控制的 Details 部分以及 [![Open **Settings** > **Tools** > **States** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_states.svg)](https://my.home-assistant.io/redirect/tools_states/) 中的 `source_list` 属性中找到。

## 播放 Spotify 播放列表

您可以使用 `"media_content_type": "playlist"` 向 Spotify 发送播放列表，它是
[media_player.play_media](/home-assistant/integrations/media_player/#action-play-media) 动作的一部分，例如：

```yaml
# Example script to play playlist
script:
  play_jazz_guitar:
    sequence:
      - action: media_player.play_media
        target:
          entity_id: media_player.spotify
        data:
          media_content_id: "https://open.spotify.com/playlist/5xddIVAtLrZKtt4YGLM1SQ?si=YcvRqaKNTxOi043Qn4LYkg"
          media_content_type: playlist
```

`media_content_id` 值可以从 Spotify 桌面应用中获取：点击专辑封面图片旁边的更多选项（"..."），选择 "Share"，然后选择 "Copy Spotify URI" 或 "Copy Playlist Link"（在 Spotify 手机和网络应用中也可用）。或者，也可以为 `media_content_id` 提供 Spotify URI 字符串（例如 `spotify:playlist:5xddIVAtLrZKtt4YGLM1SQ`）。

## 不支持的设备

- **Sonos**：虽然 Sonos 是 Spotify Connect 设备，但官方 Spotify API 不支持它。一种在 Spotify 中使用 Sonos 播放器的变通方法是通过 [Music Assistant](https://www.music-assistant.io/) 使用 `music_assistant.play_media` 动作。Music Assistant 会创建另一个以原 media_player 命名的 media_player 实体，您可以用它来播放 Spotify 的内容。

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

---
title: Last.fm
ha_release: 0.20
ha_domain: lastfm
ha_integration_type: service
ha_category:
  - Music & radio services
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@joostlek'
ha_platforms:
  - diagnostics
  - sensor
description: 将 Last.fm 传感器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Last.fm

**Last.fm** 集成 让你可以监控 [Last.fm](https://www.last.fm/) 用户的收听活动。它会为你添加的每个用户创建一个传感器，显示他们当前是否正在 scrobbling 以及正在收听什么。

## 前提条件

- 一个 [Last.fm](https://www.last.fm/) 账户。
- 一个 Last.fm API 密钥。你可以在 Last.fm 网站上注册一个 [API 账户](https://www.last.fm/api/account/create) 来创建。该页面上显示的 API secret 仅在需要读取 Last.fm 隐私设置中隐藏的收听信息时才需要。

## 配置

要将 Last.fm service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=lastfm)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=lastfm) 按钮。

- 搜索 **Last.fm** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`API key`**：来自你的 Last.fm API 账户的 API 密钥。
- **`API secret`**：可选。你的 Last.fm API 账户的 API secret。用于读取 Last.fm 隐私设置中隐藏的收听信息。
- **`Last.fm username`**：你的 Last.fm 用户名。这是该集成的主用户，并用于在下一步中查找你的好友列表。

输入 API 密钥和 Last.fm 用户名后，系统会要求你选择要跟踪的其他 Last.fm 用户。为方便起见，会显示你的好友列表，但你也可以手动输入任何 Last.fm 用户名。

如果你提供了 API secret，下一步会要求你使用 Last.fm 账户授权 Home Assistant。打开显示的链接，在 Last.fm 上选择 **Authorize**，一旦检测到授权完成，设置将自动继续。

:::note
Last.fm 只与授权该集成的账户共享隐藏的收听数据。如果你在 [Last.fm 隐私设置](https://www.last.fm/settings/privacy) 中隐藏了最近的收听信息，请使用你想跟踪的同一账户进行授权。否则，传感器状态（当前播放曲目）和 `last_played` 属性将不可用。
:::

## 配置选项

要在设置完成后添加或移除被跟踪的用户，请前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，选择 **Last.fm** 集成，然后选择 **Configure**。

- **`Last.fm usernames`**：要跟踪的 Last.fm 用户。你可以从好友列表中选择，或手动输入用户名。

## 重新配置

要为现有的 Last.fm 集成启用身份验证，或更改 API 密钥或 secret：

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择 **Last.fm**。
2. 选择条目旁边的三个点 [mdi:dots-vertical] 菜单，然后选择 **Reconfigure**。
3. 输入 **API key**，打开 **Enable authenticated access**，并输入 **API secret**。将 secret 留空以保留现有的 secret。如果你更改了 API 密钥，则必须输入匹配的 secret。
4. 在收到提示时，在 Last.fm 上授权 Home Assistant。

关闭 **Enable authenticated access** 将删除已保存的凭据，隐藏的收听信息将不再可读。

## 支持的功能

### 传感器

该集成为每个被跟踪的 Last.fm 用户创建一个传感器。

- **状态**：当前播放的曲目，格式为“Artist - Title”。当用户没有在收听时，状态为“Not Scrobbling”。
- **实体图片**：用户的 Last.fm 头像。

每个传感器还提供以下属性：

- **`last_played`**：用户最后一次 scrobble 的曲目，格式为“Artist - Title”。
- **`play_count`**：用户在 Last.fm 上 scrobble 的曲目总数。
- **`top_played`**：用户播放次数最多的曲目，格式为“Artist - Title”。

## 数据更新

该集成每 30 秒向 Last.fm 轮询 一次以获取更新的收听数据。

## 故障排除

<details>
<summary>Home Assistant 要求你重新授权 Last.fm</summary>

### 症状：“你的 Last.fm 账户需要重新授权”

Last.fm 集成显示在 **Attention required** 下方。

#### 描述

Last.fm 拒绝了已保存的授权，例如，因为访问权限已被撤销。

#### 解决方法

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 在 **Attention required** 下方，在 **Last.fm** 卡片上选择 **Reconfigure**。
3. 选择 **Submit**，并在 Last.fm 上授权 Home Assistant。请使用你作为 **Last.fm username** 输入的账户。

</details>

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

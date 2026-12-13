---
title: Mastodon
ha_release: 0.67
ha_domain: mastodon
ha_integration_type: service
ha_category:
  - News & social media
ha_iot_class: Cloud Polling
ha_quality_scale: gold
ha_config_flow: true
ha_codeowners:
  - '@fabaff'
  - '@andrew-codechimp'
ha_platforms:
  - binary_sensor
  - diagnostics
  - sensor
description: 关于如何将 Mastodon 发帖和账户统计添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Mastodon

**Mastodon** 集成 集成（integration）使用 [Mastodon](https://joinmastodon.org/) 发布状态更新、获取账户统计信息以及静音账户。

## 使用场景

- 将本地气象站的数据发布到您的 Mastodon 账户。
- 在 Home Assistant 仪表盘上显示您的关注者数量。
- 当您关注的账户发布新状态时接收通知。
- 在您忙碌或离开时静音账户，以精简您的时间线。

## 设置

在 Mastodon 网页界面中前往 **Preferences**（偏好设置），然后进入 **Development**（开发）并创建一个新应用。

至少选择以下权限范围：**read:accounts**、**write:accounts**、**write:statuses**、**write:media** 和 **write:mutes**。

选择 **Submit**（提交）以创建应用，并生成集成所需的密钥、私密密钥和令牌。

## 配置

要将 Mastodon service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=mastodon)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=mastodon) 按钮。

- 搜索 **Mastodon** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`URL`**：您的 Mastodon 实例的 URL，例如 `https://mastodon.social`。
- **`Client key`**：在您的 Mastodon 账户网页界面中创建的应用的客户端密钥。
- **`Client secret`**：在您的 Mastodon 账户网页界面中创建的应用的客户端私密密钥。
- **`Access token`**：在您的 Mastodon 账户网页界面中创建的应用的访问令牌。

## 传感器

该集成将为 Mastodon 账户创建以下传感器（sensor）：

- **Followers**（关注者）：关注此账户的账户总数。
- **Following**（正在关注）：此账户关注的账户总数。
- **Posts**（帖子）：该账户发布的帖子总数。
- **Last post**（最后发帖）：最后一条帖子发布的时间
- **Username**（用户名）：显示账户用户名和头像，以及显示名称、简介和创建日期等属性。

传感器每小时更新一次。

## 二进制传感器

- **Bot**（机器人）：表示该账户是否执行自动化操作、是否无人主动监控，或是否标识为机器人。
- **Discoverable**（可发现）：表示该账户是否可被发现。公开帖子和个人资料可能会在 Mastodon 全站被推荐或精选。
- **Indexable**（可索引）：表示公开帖子是否会出现在 Mastodon 的搜索结果中。
- **Limited**（受限）：表示该账户是否已被管理员[限制](https://docs.joinmastodon.org/admin/moderation/#limit-user)。受限账户对该实例上的用户隐藏，其内容不对外公开。
- **Moved**（已迁移）：表示该账户处于非活动状态，因为用户已迁移到新账户。
- **Suspended**（已停用）：表示该账户是否已被停用。
- **Memorial**（纪念账户）：表示该账户是否被标记为纪念账户。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 示例

<details>
<summary>发布状态动作示例</summary>

使用您账户的默认可见性发布状态的动作示例：

```yaml
- action: mastodon.post
  data:
    config_entry_id: YOUR_MASTODON_CONFIG_ENTITY_ID
    status: "A toot from Home Assistant"
```

</details>

<details>
<summary>私密发帖动作示例</summary>

这会向 Mastodon 发布一条状态，但可见性标记为 `private`，因此只有关注者才能看到它。

```yaml
- action: mastodon.post
  data:
    config_entry_id: YOUR_MASTODON_CONFIG_ENTITY_ID
    status: "A private toot from Home Assistant"
    visibility: private
```

</details>

<details>
<summary>避免近期重复发布的状态发帖动作示例</summary>

发布状态的动作示例，但确保同一状态在一小时内不会被发布多次。此检查由您的 Mastodon 实例执行。

```yaml
actions:
  - variables:
      toot: A toot from Home Assistant
  - action: mastodon.post
    data:
      config_entry_id: YOUR_MASTODON_CONFIG_ENTITY_ID
      status: "{{ toot }}"
      idempotency_key: {{ toot | md5 }}
```

</details>

<details>
<summary>媒体发帖动作示例</summary>

这会向 Mastodon 发布一条包含图片的状态。

```yaml
- action: mastodon.post
  data:
    config_entry_id: YOUR_MASTODON_CONFIG_ENTITY_ID
    status: "A media toot from Home Assistant"
    media: /config/www/funny_meme.png
```

</details>

<details>
<summary>包含媒体和内容警告、且不会出现在公开时间线中的发帖示例</summary>

这会向 Mastodon 发布一条包含图片的状态，带有描述、内容警告，且可见性为 `unlisted`，因此不会显示在公开时间线中。

```yaml
- action: mastodon.post
  data:
    config_entry_id: YOUR_MASTODON_CONFIG_ENTITY_ID
    status: "A media toot from Home Assistant"
    visibility: unlisted
    media: /config/www/funny_meme.png
    media_description: "A funny meme"
    content_warning: "This might not be funny enough"
```

</details>

<details>
<summary>度假期间静音您所关注账户的示例</summary>

此自动化（automation）会查找您日历中的事件，并在事件进行期间静音指定账户，在事件结束后取消静音。

```yaml
alias: Mastodon mute example
description: "Mute a Mastodon account while a calendar event is active"
triggers:
  - trigger: calendar.event_started
    target:
      entity_id: calendar.YOUR_CALENDAR
    id: start
  - trigger: calendar.event_ended
    target:
      entity_id: calendar.YOUR_CALENDAR
    id: end
actions:
  - choose:
      - conditions:
          - condition: trigger
            id:
              - start
        sequence:
          - action: mastodon.mute_account
            data:
              config_entry_id: YOUR_MASTODON_CONFIG_ENTITY_ID
              account_name: "@commute-news@mytown.online"
      - conditions:
          - condition: trigger
            id:
              - end
        sequence:
          - action: mastodon.unmute_account
            data:
              config_entry_id: YOUR_MASTODON_CONFIG_ENTITY_ID
              account_name: "@commute-news@mytown.online"
```

</details>

有关如何在自动化中使用通知的更多信息，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。

## 已知限制

该集成不提供获取该账户的时间线、收藏、书签或转推帖子的功能。

Mastodon 账户详情仅显示您最后发布状态的日期，而不显示时间。如果您使用 `mastodon.get_account` 动作来监控新帖子，则应改为关注动作响应中的 `statuses_count` 字段的变化。

## 故障排除

### 无法使用动作

#### 症状：“使用动作时日志中出现错误”

使用动作时，日志中会显示与权限相关的错误。

#### 描述

动作需要您的 Mastodon 账户中的特定权限才能读取或写入数据。

#### 解决方法

请确保您已在 Mastodon 账户中正确设置这些权限，请参阅[设置说明](#setup)。

## 移除集成

此集成遵循标准的集成移除流程。移除集成后，您可以从 Mastodon 账户中移除应用注册（假设它仅被此集成使用）：在 Mastodon 网页界面中前往 **Preferences**（偏好设置），然后进入 **Development**（开发），并删除您为 Home Assistant 创建的应用。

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

---
title: Seerr
ha_release: 2025.2
ha_domain: overseerr
ha_integration_type: service
ha_category:
  - TV & streaming
ha_iot_class: Local Push
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@joostlek'
  - '@AmGarera'
  - '@felixschndr'
ha_platforms:
  - diagnostics
  - event
  - sensor
description: 有关如何将 Seerr 与 Home Assistant 配置的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Seerr

Seerr 是一项允许您管理媒体请求，并将这些媒体请求与 Plex、Jellyfin、Radarr 和 Sonarr 集成的服务。**Seerr** 集成 允许您集成您的 [Seerr](https://seerr.dev/) 实例。该集成向后兼容 [Overseerr](https://github.com/sct/overseerr)。

## 配置

要将 Seerr service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=overseerr)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=overseerr) 按钮。

- 搜索 **Seerr** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`URL`**（`string`，必需）：您的 Seerr 实例的 URL。
- **`API key`**（`string`，必需）：您的 Seerr 实例的 API 密钥，可以在 Seerr 设置中找到。

## 支持的版本

本集成支持最新版本的 Seerr。

## 支持的功能

Seerr 集成为 Home Assistant 提供了若干实体（entity）。
以下是这些实体的概览。

### 事件

Seerr 提供了一个用于媒体相关更新的事件（event）实体。
该实体可能的事件有：
 - `pending`
 - `approved`
 - `available`
 - `failed`
 - `declined`
 - `auto_approved`

与请求相关的数据存储在属性中。

### 传感器

该集成为存储在 Seerr 中的请求和问题提供统计数据。

#### 请求传感器

包括以下传感器：
 - 总请求数
 - 电影请求数
 - 电视请求数
 - 待处理请求数
 - 已拒绝请求数
 - 处理中请求数
 - 可用请求数

#### 问题传感器

包括以下传感器：
 - 总问题数
 - 打开的问题数
 - 已关闭的问题数
 - 视频问题数
 - 音频问题数
 - 字幕问题数

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 使用场景

该集成可用于构建自动化（automation），以帮助您接收新媒体请求和问题的通知。

## 自动化示例

<details>
<summary>有新请求时向我发送推送通知</summary>

```yaml
alias: "Overseerr push notification"
description: "Send me a push notification on a new media request"
triggers:
  - trigger: state
    entity_id:
      - event.overseerr_last_media_event
    not_from:
      - unknown
      - unavailable
conditions:
  - condition: template
    value_template: >-
      {{ state_attr('event.overseerr_last_media_event', 'event_type') ==
      'pending' }}
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    metadata: {}
    data:
      message: >-
        {{ state_attr('event.overseerr_last_media_event', 'subject') }} has been
        requested
```

</details>

<details>
<summary>当打开的问题数超过阈值时发送通知</summary>

```yaml
alias: "Notify when too many open issues"
description: "Alert when open issues in Overseerr exceed 10"
triggers:
  - trigger: numeric_state
    entity_id:
      - sensor.overseerr_open_issues
    above: 10
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: >-
        Warning: {{ states('sensor.overseerr_open_issues') }} open issues in Overseerr!
      title: "High Issue Count"
```

</details>

<details>
<summary>使用统计传感器跟踪音频问题趋势</summary>

```yaml
alias: "Monitor audio issue trends"
description: "Create a statistics sensor to track audio issue trends over time"
sensor:
  - platform: statistics
    name: "Audio Issues Statistics"
    entity_id: sensor.overseerr_audio_issues
    state_characteristic: mean
    max_age:
      days: 7
    sampling_size: 100
```

</details>

<details>
<summary>当视频问题激增时发出警报</summary>

```yaml
alias: "Video issues spike alert"
description: "Notify when video issues increase significantly"
triggers:
  - trigger: numeric_state
    entity_id:
      - sensor.overseerr_video_issues
    above: 5
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: >-
        Video issues are elevated: {{ states('sensor.overseerr_video_issues') }} issues detected
      title: "Video Quality Alert"
```

</details>

<details>
<summary>每日问题报告</summary>

```yaml
alias: "Daily Overseerr issue summary"
description: "Send a daily report of all issue types"
triggers:
  - trigger: time
    at: "09:00:00"
conditions:
  - condition: numeric_state
    entity_id: sensor.overseerr_total_issues
    above: 0
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      title: "Overseerr Daily Report"
      message: >-
        Total Issues: {{ states('sensor.overseerr_total_issues') }}
        Open: {{ states('sensor.overseerr_open_issues') }}
        Closed: {{ states('sensor.overseerr_closed_issues') }}
        Video: {{ states('sensor.overseerr_video_issues') }}
        Audio: {{ states('sensor.overseerr_audio_issues') }}
        Subtitle: {{ states('sensor.overseerr_subtitle_issues') }}
```

</details>

<details>
<summary>为字幕问题创建仪表盘徽章</summary>

```yaml
type: entity
entity: sensor.overseerr_subtitle_issues
name: Subtitle Issues
icon: mdi:subtitles
```

</details>

## 数据更新

在加载集成时，它会尝试在 Seerr 中配置 webhook，以便向 Home Assistant 提供更新。
这使该集成成为一种基于推送的集成。

当集成收到有关请求的更新时，它会更新统计数据以确保其保持最新。
此外，该集成每 5 分钟检查一次更新。

## 已知限制

使用该集成存在一些已知的限制：
- Seerr 同一时间只能设置一个 webhook。
这意味着同一时间您只能将一个 Home Assistant 实例连接到您的 Seerr 实例。
- 该集成无法在开启 <abbr title="cross-site request forgery">CSRF</abbr> 保护的情况下正常工作。请在 Overseerr 中前往 **Settings**（设置）并关闭 **CSRF Protection**（CSRF 保护）。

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

## 故障排除

<details>
<summary>注册 Seerr webhook 失败</summary>

请确保您的 Seerr 实例能够访问您的 Home Assistant 实例。

</details>

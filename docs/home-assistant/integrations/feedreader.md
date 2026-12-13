---
title: Feedreader
ha_release: 0.18
ha_domain: feedreader
related:
  - docs: /common-tasks/general/#defining-a-custom-polling-interval
  - title: 定义自定义轮询间隔
ha_integration_type: service
ha_category:
  - News & social media
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@mib1185'
ha_platforms:
  - diagnostics
  - event
description: 将 RSS 订阅源集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Feedreader

添加一个 RSS/Atom 订阅源阅读器，每小时轮询订阅源，并将新条目发送到事件总线。

## 配置

要将 Feedreader service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=feedreader)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=feedreader) 按钮。

- 搜索 **Feedreader** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`URL`**：你想要集成的 RSS/Atom 订阅源的 URL。

## 选项

要为 Feedreader 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 Feedreader 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此服务的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/service-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

- **`Maximum feed entries`**：从每个订阅源中提取的最大条目数。

## 用法

### 自动化

Feedreader 事件可以开箱即用地用于触发器自动化动作，例如：

```yaml
automation:
  - alias: "Trigger action when new element(s) in RSS feed"
    triggers:
      - trigger: event
        event_type: feedreader
    actions:
      - action: script.turn_on
        target:
          entity_id: script.my_action
```

```yaml
automation:
  - alias: "Send notification of RSS feed title when updated"
    triggers:
      - trigger: event
        event_type: feedreader
        event_data:
          feed_url: "https://hasspodcast.io/feed/podcast"
    actions:
      - action: persistent_notification.create
        data:
          title: "New HA Podcast available"
          message: "New Podcast available - {{ as_timestamp(now()) | timestamp_custom('%I:%M:%S %p %d%b%Y', true) }}"
          notification_id: "{{ trigger.event.data.title }}"
```

`trigger.event.data` 变量至少包含以下键，根据所配置订阅源提供的数据，可能还会有更多键。

| 键 | 描述 |
| --- | --- |
| `trigger.event.data.link` | 此订阅源条目的 URL。 |
| `trigger.event.data.title` | 此订阅源条目的标题。 |
| `trigger.event.data.description` | 此订阅源条目的描述。 |
| `trigger.event.data.content` | 此订阅源条目的内容。 |

### 事件实体

每个已配置的订阅源都会创建一个事件实体实体，它始终代表该订阅源的最新条目。

### 视频教程

此视频教程讲解了如何设置订阅源阅读器，并在 Home Assistant 的仪表盘上显示新闻订阅源条目列表。

<lite-youtube videoid="wqmLnjWQ4eY" videotitle="Show RSS News feeds on your Dashboard in Home Assistant!" posterquality="maxresdefault"></lite-youtube>

### 事件监听器

对于更高级的用例，可以改用一个注册到 `feedreader` 事件 类型的自定义集成：

```python
EVENT_FEEDREADER = "feedreader"
hass.bus.listen(EVENT_FEEDREADER, event_listener)
```

要开始开发自定义集成，请参阅[开发者](/home-assistant/developers)文档。

### 其他示例

如需一个开箱即用的 Feedreader 完整打包示例，你可以使用 [PodCast notifier](https://github.com/CCOSTAN/Home-AssistantConfig/blob/22c19375ac5dcb49e0648aa16c431537407aa5e4/config/packages/hasspodcast.yaml)。

## 移除集成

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

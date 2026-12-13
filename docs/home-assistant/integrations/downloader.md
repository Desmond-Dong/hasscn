---
title: Downloader
ha_release: pre 0.7
ha_domain: downloader
ha_integration_type: service
ha_category:
  - Web & data connectors
ha_quality_scale: internal
ha_config_flow: true
ha_codeowners:
  - '@erwindouna'
description: 有关如何在 Home Assistant 中设置下载器集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Downloader

**Downloader** 集成 提供了一个用于下载文件的动作。当下载目录不存在时，它会报错并停止自身设置。该目录需要对运行 Home Assistant 的用户可写。

## 配置

要将 Downloader service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=downloader)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=downloader) 按钮。

- 搜索 **Downloader** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

如果路径不是绝对路径，则假定其相对于 Home Assistant 配置目录（例如 `/config/downloads`）。因此，如果你有一个名为 `/config/my_download_folder` 的文件夹，当提示 **选择要存储下载内容的位置** 时，请输入 `my_download_folder`。Home Assistant 会检查该目录是否存在。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

### 下载状态事件

当下载成功完成时，Home Assistant 会向事件总线发出一个 `downloader_download_completed` 事件，你可以基于它编写自动化。
如果下载失败，则会发出另一个事件 `downloader_download_failed`，以表示下载未能成功完成。

除了事件之外，还可以使用以下负载参数：

| 参数 | 描述                                                                                                                                                                                                                                                    |
|-----------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `url`  | 所请求的 `url`。|
| `filename`    | 正在下载的文件的 `name`。|

#### 示例自动化：

```yaml
- alias: "Download Failed Notification"
  triggers:
    - trigger: event
      event_type: downloader_download_failed
  actions:
    - action: persistent_notification.create
      data:
        message: "{{ trigger.event.data.filename }} download failed"
        title: "Download Failed"
 ```

---
title: Local file
ha_release: 0.22
ha_domain: local_file
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Web & data connectors
  - Cameras
ha_iot_class: Local Polling
ha_config_flow: true
ha_platforms:
  - camera
description: 在 Home Assistant 中使用本地文件作为摄像头的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Local file

**本地文件（Local file）**摄像头集成允许你将磁盘上的图像文件作为摄像头集成到 Home Assistant 中。如果文件系统上的图像被更新，Home Assistant 中显示的图像也会随之更新。可以使用 `local_file.update_file_path` 动作通过自动化来更新图像。

`local_file` 摄像头例如可以与各种在本地保存临时图像的摄像头平台配合使用。它也可以用来显示你定期渲染的图表，然后该图表会显示在 Home Assistant 中。

:::note
必须将文件路径添加到 [allowlist_external_dirs](/home-assistant/integrations/homeassistant/#allowlist_external_dirs) 中，集成才能读取它。
:::

## 配置

要将 Local file integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=local_file)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=local_file) 按钮。

- 搜索 **Local file** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

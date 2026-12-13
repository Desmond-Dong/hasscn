---
title: Syncthing
ha_release: 2021.6
ha_domain: syncthing
ha_integration_type: service
ha_category:
  - NAS & servers
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@zhulik'
ha_platforms:
  - sensor
description: 如何在 Home Assistant 中集成 Syncthing 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Syncthing

[Syncthing](https://syncthing.net/) 是一款持续文件同步程序。它可以在两台或多台计算机之间实时同步文件，并安全地防止他人窥视。

Syncthing 集成允许您在 Home Assistant 中监控已同步文件夹的状态，并根据这些信息设置自动化。

## 前提条件

要设置监控，您需要获取一个**API 密钥**。在浏览器中打开 Syncthing 网页界面（例如 `http://127.0.0.1:8384`），然后前往 **Actions** > **Settings**。您可以在设置对话框的右侧找到该密钥。

## 配置

要将 Syncthing service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=syncthing)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=syncthing) 按钮。

- 搜索 **Syncthing** 并选择它。
- 按照屏幕上的说明完成设置。

</details>


## 集成实体

Syncthing 集成会为每个正在同步的文件夹添加一个传感器：

![Syncthing Sensors](/home-assistant/images/integrations/syncthing/sensors.png)

![Syncthing Sensors](/home-assistant/images/integrations/syncthing/sensor.png)

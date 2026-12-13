---
title: Version
ha_release: 0.52
ha_domain: version
ha_category:
  - Monitoring
ha_iot_class: Local Push
ha_quality_scale: internal
ha_config_flow: true
ha_codeowners:
  - '@ludeeus'
ha_platforms:
  - binary_sensor
  - diagnostics
  - sensor
description: 将 Version 集成接入 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Version

**Version** 集成 可以显示当前的 Home Assistant Core 版本。

## 配置

要将 Version integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=version)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=version) 按钮。

- 搜索 **Version** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 版本来源

通过此 集成，您可以选择多种来源来获取版本。

- **`Local installation`**：这将获取您当前正在运行的版本。
- **`Home Assistant Versions`**：这将使用与 Supervisor 相同的来源，根据您选择的通道和镜像检查更新。
- **`Home Assistant Website`**：这将检查您当前阅读此内容的网站，以查找最新版本。
- **`Docker Hub`**：这将根据您选择的通道和镜像，检查发布到 Docker Hub 的最新标签。
- **`Python Package Index (PyPI)`**：这将在 PyPI 上检查最新发布的软件包。

## 实体

此 集成 创建的实体取决于您设置时选择的来源（您也可以多次设置该 集成 以使用更多来源）。

### 传感器

对于所有来源，该 集成 都会创建一个 [sensor](/home-assistant/integrations/sensor) 实体，显示发布到该来源的最新版本。

### 二进制传感器

对于所有来源（["Local installation"](#local-installation) 来源除外），该 集成 都会创建一个 [binary_sensor](/home-assistant/integrations/binary_sensor) 实体，显示该来源上是否发布了比您当前运行版本更新的版本。

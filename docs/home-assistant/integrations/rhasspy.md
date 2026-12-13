---
title: Rhasspy
ha_release: 2022.8
ha_domain: rhasspy
ha_category:
  - Voice assistants
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@synesthesiam'
description: 在 Home Assistant 中设置 Rhasspy 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Rhasspy

**Rhasspy** 集成 允许您在 Home Assistant 安装中使用 [Rhasspy 语音助手](https://rhasspy.readthedocs.io)。Rhasspy 是一套开源、完全离线的语音助手服务，支持多种人类语言。

## 配置

要将 Rhasspy integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=rhasspy)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=rhasspy) 按钮。

- 搜索 **Rhasspy** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

Rhasspy 有两种版本。如果您只是想试用一下，可以将麦克风和扬声器连接到运行 Home Assistant 的机器上，并将 Rhasspy Junior 作为 Home Assistant 的应用安装。安装完成后，您可以说出任意[这些预定义的句子](https://github.com/rhasspy/rhasspy-junior#domains)。

[![Open **Add-on** in your Home Assistant instance.](https://my.home-assistant.io/badges/supervisor_addon.svg)](https://my.home-assistant.io/redirect/supervisor_addon/)

适合有 Rhasspy 使用经验并想深入了解的用户。完整版 Rhasspy 允许调整每一个可能的设置，并且要求您在使用前完成这些调整。它也可以作为应用安装：

[![Open **Add-on** in your Home Assistant instance.](https://my.home-assistant.io/badges/supervisor_addon.svg)](https://my.home-assistant.io/redirect/supervisor_addon/)

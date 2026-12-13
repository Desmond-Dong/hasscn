---
title: File size
ha_release: 0.64
ha_domain: filesize
ha_category:
  - Monitoring
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@gjohansson-ST'
ha_platforms:
  - sensor
description: 用于监控文件大小的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# File size

**File size** 集成 用于显示文件的大小（以 MB 为单位）。

:::important
文件路径还必须添加到 `configuration.yaml` 中的 [allowlist_external_dirs](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。

监控配置文件夹中文件的 `allowlist_external_dirs` 配置示例。

```yaml

homeassistant:
  allowlist_external_dirs:
    - "/config" # Default configuration directory

```

文件路径应为绝对路径。例如：`/config/home-assistant_v2.db` 用于监控默认数据库的大小。
:::

## 配置

要将 File size integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=filesize)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=filesize) 按钮。

- 搜索 **File size** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

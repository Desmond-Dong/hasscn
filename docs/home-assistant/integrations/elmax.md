---
title: Elmax
ha_release: 2022.2
ha_domain: elmax
ha_category:
  - Alarm systems
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@albertogeniola'
ha_platforms:
  - alarm_control_panel
  - binary_sensor
  - cover
  - switch
description: 如何在 Home Assistant 中集成 Elmax 面板的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Elmax

**Elmax** 集成 可让 Home Assistant 与 [ELMAX](https://www.elmaxsrl.it/) 控制面板集成。Elmax 面板是专注于入侵检测和家庭监控的家居自动化系统。

当前集成能够控制连接到 Elmax 面板的家居自动化开关和执行器。

## 配置

要将 Elmax integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=elmax)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=elmax) 按钮。

- 搜索 **Elmax** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

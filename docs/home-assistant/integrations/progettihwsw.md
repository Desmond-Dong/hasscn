---
title: ProgettiHWSW Automation
ha_release: 0.115
ha_domain: progettihwsw
ha_integration_type: device
ha_category:
  - Boards & hardware interfaces
  - Plugs & switches
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@ardaseremet'
ha_platforms:
  - binary_sensor
  - switch
description: 将 ProgettiHWSW 远程继电器板集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# ProgettiHWSW Automation

**ProgettiHWSW Automation** 集成 将 ProgettiHWSW 板卡的自动化体验带入 Home Assistant。

## 配置

要将 ProgettiHWSW Automation device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=progettihwsw)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=progettihwsw) 按钮。

- 搜索 **ProgettiHWSW Automation** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 二进制传感器

`progettihwsw` 二进制传感器平台允许您读取 [ProgettiHWSW Board](http://www.progetti-hw-sw.it/) 的输入值。

传感器的输入编号显示在板卡的外壳和 PCB 上。

## 开关

`progettihwsw` 开关平台允许您控制 [ProgettiHWSW Board](http://www.progetti-hw-sw.it/) 的继电器。

有关这些板卡的更多信息，请访问[我们的网站](http://www.progetti-hw-sw.it/)。

### 故障排除

此集成目前没有已知错误。欢迎随时向我们提交问题。

---
title: Apollo Automation
ha_release: 0.85
ha_domain: apollo_automation
works_with:
  - local
ha_integration_type: virtual
ha_supporting_domain: esphome
ha_supporting_integration: ESPHome
description: 通过 ESPHome 集成连接并控制您的 Apollo Automation 设备 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Apollo Automation

[Apollo automation](https://apolloautomation.com/) 是 Made for ESPHome 计划的成员。

Apollo Automation 设备可在本地运行，并与 Home Assistant 中的 [ESPHome](/home-assistant/integrations/esphome/) 集成无缝集成。由于所有连接均在本地完成，因此来自 Home Assistant 的状态更新和设备控制都能即时完成。

Home Assistant 对 Apollo Automation 设备的支持由
[ESPHome](/home-assistant/integrations/esphome)
集成提供。

Apollo Automation 设备要么是贴牌设备，要么是共享相同通信协议的设备，因此可以通过
[ESPHome](/home-assistant/integrations/esphome)
集成来使用它们。

## 配置

要将 Apollo Automation 集成 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=esphome)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=esphome) 按钮。

- 搜索 **Apollo Automation** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 使用信息

有关如何在 Home Assistant 中使用 Apollo Automation 的更多文档，请参阅
[ESPHome 集成文档页面](/home-assistant/integrations/esphome)。

## 与 Home Assistant 认证设备兼容

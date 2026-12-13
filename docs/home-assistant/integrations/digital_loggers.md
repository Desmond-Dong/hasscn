---
title: Digital Loggers
ha_domain: digital_loggers
ha_release: pre 0.7
ha_integration_type: virtual
ha_supporting_domain: wemo
ha_supporting_integration: Belkin WeMo
description: 使用 Belkin WeMo 集成连接并控制您的 Digital Loggers 设备 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Digital Loggers

Home Assistant 对 Digital Loggers 设备的支持由
[Belkin WeMo](/home-assistant/integrations/wemo)
集成提供。

Digital Loggers 设备要么是贴牌设备，要么是共享相同通信协议的设备，因此可以通过
[Belkin WeMo](/home-assistant/integrations/wemo)
集成来使用它们。

## 配置

要将 Digital Loggers 集成 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=wemo)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=wemo) 按钮。

- 搜索 **Digital Loggers** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 使用信息

有关如何在 Home Assistant 中使用 Digital Loggers 的更多文档，请参阅
[Belkin WeMo 集成文档页面](/home-assistant/integrations/wemo)。

目前唯一经过测试且可正常工作的型号是 Pro Switch。

受支持的 Digital Loggers 型号模拟了 WeMo 协议，但该功能默认并未自动启用。
要启用此功能，请找到您设备的 IP 地址并登录。点击 External APIs，勾选允许 CoAP 的复选框，然后点击提交。

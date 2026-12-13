---
title: Fujitsu anywAIR
ha_release: 0.117
ha_domain: fujitsu_anywair
ha_integration_type: virtual
ha_supporting_domain: advantage_air
ha_supporting_integration: Advantage Air
description: 使用 Advantage Air 集成连接并控制您的 Fujitsu anywAIR 设备 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Fujitsu anywAIR

Home Assistant 对 Fujitsu anywAIR 设备的支持由
[Advantage Air](/home-assistant/integrations/advantage_air)
集成提供。

Fujitsu anywAIR 设备要么是贴牌设备，要么是共享相同通信协议的设备，因此可以通过
[Advantage Air](/home-assistant/integrations/advantage_air)
集成来使用它们。

## 配置

要将 Fujitsu anywAIR 集成 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=advantage_air)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=advantage_air) 按钮。

- 搜索 **Fujitsu anywAIR** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 使用信息

有关如何在 Home Assistant 中使用 Fujitsu anywAIR 的更多文档，请参阅
[Advantage Air 集成文档页面](/home-assistant/integrations/advantage_air)。

## 端口配置

Fujitsu anywAiR 使用端口 **10211** 进行 API 通信。您需要将 Advantage Air 集成提供的默认端口更改为 **10211**，才能将其与 Fujitsu anywAiR 一起使用。

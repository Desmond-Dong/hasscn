---
title: Voice over IP
ha_release: 2023.5
ha_domain: voip
ha_integration_type: hub
ha_category:
  - Voice assistants
ha_iot_class: Local Push
ha_quality_scale: internal
ha_config_flow: true
ha_codeowners:
  - '@home-assistant/core'
  - '@jaminh'
ha_platforms:
  - assist_satellite
  - select
  - switch
description: IP 语音 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Voice over IP

**VoIP** 集成 集成（integration）让用户可以通过模拟电话和 VoIP 适配器与 [Assist](/home-assistant/voice_control/) 对话。目前，该系统支持 [Grandstream HT801](https://www.amazon.com/dp/B06XW1BQHC)。详细说明请参阅[该教程](/home-assistant/voice_control/worlds-most-private-voice-assistant)。

作为替代方案，可以使用 [Grandstream HT802](https://www.amazon.com/Grandstream-GS-HT802-Analog-Telephone-Adapter/dp/B01JH7MYKA/)，它与前面提到的 HT801 基本相同，但有两个电话端口，Home Assistant 目前仅支持使用其中一个端口。

此外，据反馈 Grandstream HT812 也可以正常工作。Home Assistant 仅支持使用两个电话端口中的一个。

如果您在运行其他 VoIP 软件的机器上运行 Home Assistant，可以在配置中设置 **VoIP** 集成 集成监听的端口。对于呼出电话，如有需要，您可以指定一个 **SIP user** 值，该值将通过 **From** 头部发送到电话。

<p class='img'>
  <img src="/home-assistant/images/integrations/voip/voip_adapter.png" />
  将电话连接到 Home Assistant 需要一个适配器。
</p>

## 配置

要将 Voice over IP hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=voip)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=voip) 按钮。

- 搜索 **Voice over IP** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

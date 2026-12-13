---
title: IKEA TRÅDFRI
featured: true
ha_release: 0.43
ha_domain: tradfri
ha_integration_type: hub
ha_category:
  - Smart home hubs
  - Bulbs & lamps
ha_iot_class: Local Polling
ha_config_flow: true
ha_platforms:
  - cover
  - diagnostics
  - fan
  - light
  - sensor
  - switch
description: 访问并控制您的 IKEA Trådfri 网关及其连接的基于 Zigbee 的设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# IKEA TRÅDFRI

**IKEA TRÅDFRI** 集成 集成允许您将 IKEA Trådfri 网关连接到 Home Assistant。该网关可以控制连接到它的兼容的基于 Zigbee 的灯具（通过 Zigbee Light Link 认证的产品）。

## 配置

要将 IKEA TRÅDFRI hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tradfri)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tradfri) 按钮。

- 搜索 **IKEA TRÅDFRI** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

系统会提示您通过 Home Assistant 界面配置网关。配置过程非常简单：在提示时，输入印在 IKEA Trådfri 网关底部贴纸上的安全密钥，然后点击 *configure*（配置）。

:::tip
如果您看到“无法连接”的消息，请重启网关并重试。别忘了在路由器或 DHCP 服务器上为您的 IKEA Trådfri 网关分配一个固定的 IP 地址。
:::

:::note
目前还没有针对 2022 年 10 月发布的 Dirigera 集线器的专用核心集成。

不过，Dirigera 集线器可以通过 [HomeKit 设备](/home-assistant/integrations/homekit_controller/)集成或 [Matter](/home-assistant/integrations/matter/#using-a-matter-bridge) 集成直接接入。从集线器版本 2.615.8（2024 年 9 月）开始，通过 Matter Bridge 支持以下设备类型：灯具（包括驱动器）、智能插头/插座、联网窗帘、遥控器、运动传感器、门窗传感器、空气净化器和空气质量传感器。
:::

## 故障排除

### 安全密钥错误

`Fatal DTLS error: code 20` 可能表示安全密钥缺失或不正确。请特别注意，例如“I”和“l”很容易混淆。

### 固件更新

更新 IKEA Trådfri 网关固件后，可能需要重新执行配置过程。固件更新后您可能遇到的一个错误是 `Fatal DTLS error: code 115`。如果遇到问题：
- 如果是通过该集成配置的：请通过 设置 > 集成 > Tradfri > 删除（垃圾桶图标）移除该集成

然后重启 Home Assistant。在提示时，输入安全密钥并点击 *configure*（配置），就像初次设置时一样。

## 已知限制

- TRÅDFRI Shortcut 按钮、遥控器和运动传感器只会向 Home Assistant 发送其电池状态信息，而不发送事件，因此无法用于自动化。如果您想使用这些设备进行自动化，则需要使用 [ZHA](/home-assistant/integrations/zha/)，或如上所述的 [HomeKit 设备](/home-assistant/integrations/homekit_controller)集成。
- 您在应用中找到的分组不会被导入 Home Assistant，因为已知它们会导致稳定性问题。我们建议您改用原生的[灯分组](/home-assistant/integrations/group#binary-sensor-light-and-switch-groups)。

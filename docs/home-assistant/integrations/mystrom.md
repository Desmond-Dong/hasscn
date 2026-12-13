---
title: myStrom
ha_release: 0.43
ha_domain: mystrom
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_integration_type: device
ha_category:
  - Plugs & switches
  - Bulbs & lamps
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@fabaff'
ha_platforms:
  - binary_sensor
  - light
  - sensor
  - switch
description: 有关如何将 myStrom WiFi 开关、灯泡和运动传感器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

Home Assistant 目前支持以下设备类型：

- [灯、开关和运动传感器](#lights-switches-and-motion-sensors)
- [二进制传感器（binary sensor）](#binary-sensor)

## 灯、开关和运动传感器

myStrom 集成 集成允许您控制 [myStrom](https://mystrom.ch/) 的 Wi-Fi 灯泡、Wi-Fi 开关和 Wi-Fi 运动传感器。请确保您已在开关的 Web 前端中，于 **Advanced**（高级）下启用了 REST API。

支持的设备包括：

- Switch CH v1 (101)
- Bulb (102)
- LED strip (105)
- Switch CH v2 (106)
- Switch EU (107)
- Motion Sensor (110)
- Switch Zero (120)

开关提供两个传感器：

- 温度
- 能耗

运动传感器提供两个 HA 传感器：

- 温度
- 照度

## 配置

要将 myStrom device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=mystrom)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=mystrom) 按钮。

- 搜索 **myStrom** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

检查您是否可以访问位于 `IP_ADRRESS` 的灯。有关您灯的详细信息将以 JSON 响应的形式提供。

```bash
$ curl http://[IP_ADDRESS]/api/v1/device/[MAC_ADDRESS]

{
  "MAC_ADDRESS": {
    "type": "rgblamp",
    "battery": false,
    "reachable": true,
    "meshroot": false,
    "on": true,
    "color": "0;0;100",
    "mode": "hsv",
    "ramp": 409,
    "power": 5.1,
    "fw_version": "2.25"
  }
}
```

## 二进制传感器（binary sensor）

`mystrom` 二进制传感器平台允许您在 Home Assistant 中使用 [myStrom Wifi 按钮](https://mystrom.ch/wifi-button/)。myStrom Wifi 按钮支持三种、myStrom WiFi Button + 支持四种不同的按压模式：

- `single`：短按（约 1/2 秒）
- `double`：连续短按 2 次（2 秒内）
- `long`：长按（约 2 秒）
- `touch`：触摸按钮表面（仅对 WiFi Button + 有效）

首次使用某种模式时，将为该模式创建二进制传感器。如果 WiFi 按钮被按压一次，则会为 `single` 模式创建一个二进制传感器。其他模式同理。第二次使用该模式后，这些二进制传感器将完全可用。

按钮会通过其内置 LED 提供反馈：

- 白色然后绿色：模式已成功提交
- 白色然后红色：通信存在问题

要在您的安装中使用 myStrom WiFi 按钮，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: mystrom
```

:::important
固件版本 2.56 不支持 TLS/SSL。这意味着只有当 Home Assistant 与客户端/实体之间使用明文通信时，您才能使用 WiFi 按钮。
:::

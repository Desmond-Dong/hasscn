---
title: Escea
ha_release: 2022.9
ha_domain: escea
ha_integration_type: device
ha_category:
  - Thermostats & heating
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@lazdavila'
ha_platforms:
  - climate
description: 如何将 Escea 壁炉与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Escea** 集成支持对本地 [Escea](https://escea.com/) 壁炉进行监控和控制。这些壁炉在新西兰制造，并在澳大利亚和新西兰各地销售。

## 支持的硬件

该集成支持带有以太网连接的 Smart Heat 控制器、并使用本地 UDP 协议的 Escea 壁炉，包括 DF、DL、DS 和 DX 系列中的兼容型号。您的壁炉必须通过以太网连接。

不支持使用 Wi-Fi 和较新 HTTP API 的第三代（G3）控制器。兼容性取决于控制器的代数，而不仅仅是壁炉系列。

## 配置

要将 Escea device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=escea)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=escea) 按钮。

- 搜索 **Escea** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 网络设置

Escea 系统使用本地网络上的 UDP 来查找 Escea 设备并与之通信。为使其正常工作，UDP 端口 3300 必须可用于向壁炉广播和发送消息，同样，UDP 端口 3300 必须可用于监听响应。该集成目前监听 `0.0.0.0` 并向所有本地 IPv4 广播地址进行广播，此设置不可配置。

## 主控制器

支持壁炉的开/关、风扇设置和目标温度设置。也支持由壁炉测量的当前室温。

## 调试

如果您想排查此集成的问题，请为其设置日志记录：

```yaml
# Example configuration.yaml with logging for Escea
logger:
  default: warning
  logs:
    homeassistant.components.escea: debug
    pescea: debug
```

这将帮助您查找网络连接问题。

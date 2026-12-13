---
title: VersaSense
date: 2019-11-19 14:00
ha_release: 0.103
ha_domain: versasense
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Sensors
  - Wireless protocols
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@imstevenxyz'
ha_platforms:
  - sensor
  - switch
description: 集成您的 VersaSense MicroPnP 设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**VersaSense** 集成 支持 VersaSense Edge Gateway。该网关可以控制网状网络中的集线器及其外设（传感器和执行器）。

## 配置

要在您的安装中启用 VersaSense，请将其添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
versasense:
  host: GATEWAY_URI
```

```yaml
host:
  description: "VersaSense 网关的 IP 地址或主机名。包括 *协议* 和 *端口*，例如 `https://gateway.versasense.com:8889`"
  required: true
  type: string
```

## 支持的硬件

所有软件版本 >= 1.0.2.10 的 VersaSense 网关

该集成已使用以下外设和设备进行测试：

- S03 S04：温度和湿度传感器
- S06：气压传感器
- S10：光照传感器
- S17：物体检测传感器
- S19：蜂鸣器执行器
- Pxx：SmartMesh IP 集线器
- M01：SmartMesh Edge Gateway

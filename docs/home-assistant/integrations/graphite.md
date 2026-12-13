---
title: Graphite
ha_release: 0.13
ha_domain: graphite
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Web & data connectors
ha_iot_class: Local Push
ha_quality_scale: legacy
description: 将 Home Assistant 历史记录存储到 Graphite 中的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Graphite** 集成 会记录所有事件和状态变化，并将数据传送到 [graphite](http://graphiteapp.org/) 实例。

要启用此 集成，请在您的 `configuration.yaml` 文件中添加以下几行。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。

```yaml
# Example configuration.yaml entry
graphite:
```

```yaml
host:
  description: 您的 graphite 主机的 IP 地址，例如 192.168.1.10。
  required: false
  type: string
  default: localhost
port:
  description: graphite 主机上的端口。
  required: false
  type: integer
  default: 2003
protocol:
  description: "通信协议类型：`tcp` 或 `udp`。"
  required: false
  type: string
  default: tcp
prefix:
  description: Prefix 是 graphite 中的指标前缀。
  required: false
  type: string
  default: ha
```

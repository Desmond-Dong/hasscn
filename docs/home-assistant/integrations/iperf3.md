---
title: Iperf3
ha_release: 0.71
ha_domain: iperf3
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Monitoring
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@rohankapoorcom'
ha_platforms:
  - sensor
description: 如何在 Home Assistant 中使用 Iperf3 测量您的网络带宽。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Iperf3** 集成 允许您针对私有或公共的 [Iperf3](https://software.es.net/iperf/index.html) 服务器测量网络带宽性能。

启用此 集成 后，将自动为受监控的条件（见下文）创建 Iperf3 传感器。默认情况下，它每小时运行一次。用户可以在配置中通过为 Iperf3 测试定义 `scan_interval` 来更改更新频率。

## 设置

此集成要求您的操作系统上已安装 `iperf3` 命令。请参阅 [Iperf3 官方文档](https://software.es.net/iperf/obtaining.html) 了解安装说明。

## 配置

要将 `iperf3` 传感器添加到您的安装中，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

每小时整点运行一次（默认）：

```yaml
# Example configuration.yaml entry
iperf3:
  hosts:
    - host: iperf.he.net
```

```yaml
monitored_conditions:
    description: 在前端显示的传感器。
    required: false
    type: list
    keys:
      download:
        description: 下载速度（Mbit/s）。
      upload:
        description: 上传速度（Mbit/s）。
  hosts:
    description: 用于执行测试的 Iperf3 服务器列表。
    required: true
    type: list
  scan_interval:
    description: "更新之间的最小时间间隔。支持的格式：`scan_interval: 'HH:MM:SS'`、`scan_interval: 'HH:MM'` 以及时间段字典（参见下方示例）。"
    required: false
    default: 60 minutes
    type: time
  manual:
    description: "`true` 或 `false`，用于开启或关闭手动模式。手动模式将禁用计划测试。"
    required: false
    type: boolean
    default: false
```

配置变量（host）：

```yaml
host:
    description: 运行 Iperf3 的服务器名称/IP 地址，用于测试。
    required: true
    type: string
  port:
    description: Iperf3 运行所在的端口。
    required: false
    default: 5201
    type: integer
  duration:
    description: 指定测试持续时间（秒）。默认为 10，有效范围为 5 到 10。
    required: false
    default: 10
    type: integer
  parallel:
    description: 指定连接到服务器的并发流数量。默认为 1，有效范围为 1 到 20。
    default: 1
    type: integer
  protocol:
    description: 指定测试使用的协议。默认为 TCP，有效值为 TCP 或 UDP。如果您的 Iperf3 服务器位于互联网上，建议使用 TCP 而不是 UDP。如果协议设置为 UDP，由于其数据包重传问题的特性，传感器可能无法更新。
    required: false
    default: tcp
    type: string
```

### 时间段字典示例

```yaml
scan_interval:
  # At least one of these must be specified:
  days: 0
  hours: 0
  minutes: 3
  seconds: 30
  milliseconds: 0
```

您可以在[这里](https://iperf.fr/iperf-servers.php)找到公共 Iperf3 服务器列表。您也可以使用 [mlabbe/iperf3 的](https://hub.docker.com/r/mlabbe/iperf3/) Docker 镜像启动自己的 Iperf3 服务器，或者参考 `iperf3` 命令的 man 手册页。

测试自动触发的频率可以通过以秒为单位设置 `scan_interval` 的值来调整。

并行流在某些情况下会有所帮助。由于 TCP 会尽量保持公平和保守，您可以考虑增加 `parallel` 属性。请谨慎使用此值，并参阅 Iperf3 man 手册页了解更多信息。

您可以使用 `sensor.iperf3_update` 动作为所有传感器触发手动速度测试。Iperf3 还有自己的动作，允许对特定实体执行速度测试。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

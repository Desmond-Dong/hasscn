---
title: Open Hardware Monitor
ha_release: 0.48
ha_domain: openhardwaremonitor
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Monitoring
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_platforms:
  - sensor
description: 如何在 Home Assistant 中集成 Open Hardware Monitor 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Open Hardware Monitor** 集成 集成使用你安装的 [Open Hardware Monitor](https://openhardwaremonitor.org/) 作为传感器数据来源，用于显示系统信息。

## Setup

OpenHardwareMonitor 必须在主机上运行，并启用“Remote web server”（远程 Web 服务器）。你还需要在主机上打开入站端口（TCP 8085）。

在 Windows 上打开端口：

1. 进入控制面板、系统和安全以及 Windows 防火墙。
2. 选择**高级设置**，并在左侧窗格中选中**入站规则**。
3. 右键点击入站规则并选择新建规则。
4. 添加你需要打开的端口，然后点击下一步。
5. 在下一个窗口中添加协议（TCP）和端口号（8085），然后点击下一步。
6. 在下一个窗口中选择允许连接，然后点击下一步。
7. 根据需要选择网络类型，然后点击下一步。
8. 为规则命名，然后点击完成。

使用 `firewalld`（Linux）打开端口：

```bash
sudo firewall-cmd --permanent --add-port=8085/tcp
sudo firewall-cmd --reload
```

## Configuration

要将 Open Hardware Monitor 添加到你的安装中，请在你的 `configuration.yaml` 文件中添加以下内容。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: openhardwaremonitor
    host: IP_ADDRESS
```

```yaml
host:
    description: 运行 Open Hardware Monitor 的系统的 IP 地址或主机名。
    required: true
    type: string
  port:
    description: Open Hardware Monitor API 的端口。默认为 8085。
    required: false
    type: integer
```

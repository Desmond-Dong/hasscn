---
title: USB Discovery
ha_release: 2021.9
ha_domain: usb
ha_integration_type: system
ha_iot_class: Local Push
ha_quality_scale: internal
ha_codeowners:
  - '@bdraco'
  - '@puddly'
description: 在主机上发现 USB 设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**USB 发现**（USB Discovery）集成 用于检测可被 Home Assistant 集成发现的受支持 USB 设备。匹配受支持集成的设备会显示在 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 的 **Discovered**（已发现）部分。

此集成不管理 USB 存储设备。要将 USB 连接的驱动器（如 SSD 或 HDD）用作 Home Assistant Operating System 的存储，请参阅[使用外部数据磁盘](/home-assistant/common-tasks/os/#using-external-data-disk)。

- 在所有受支持的系统上，设备会在启动时被检测。
- 在具有正常 `udev` 支持的 Linux 系统上（包括 Home Assistant Operating System），设备在插入时会立即被检测。
- 在非 Linux 系统或没有 `udev` 支持的系统上，设备会在访问集成页面时以及引导过程中被检测。

USB 发现集成还在 **Settings**（设置）> **Connectivity**（连接）下提供 **Serial**（串口）面板。此面板列出 Home Assistant 通过集成或 应用 检测或跟踪的串口。这包括 USB 设备，也包括内置于系统中或通过网络共享的串口。有关此面板的详细信息，请参阅[查看您的串口](/home-assistant/connectivity/serial/#viewing-your-serial-ports)。

## 配置

此 集成 是 [`default_config:`](/home-assistant/integrations/default_config/) 的一部分。如果您选择不使用 [`default_config:`](/home-assistant/integrations/default_config/)，可以通过将以下行添加到您的 `configuration.yaml` 来添加此 集成：

```yaml
# Example configuration.yaml entry
usb:
```

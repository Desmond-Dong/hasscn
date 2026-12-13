---
title: Global Caché iTach TCP/IP to IR
ha_release: 0.39
ha_domain: itach
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Buttons & remotes
ha_iot_class: Assumed State
ha_quality_scale: legacy
ha_platforms:
  - remote
description: 将 Global Caché iTach IP2IR 网关集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Global Caché iTach TCP/IP to IR** 集成 允许您通过 Global Caché iTach 设备和 GC-100 设备控制红外（IR）设备。Global Cache 的 IR API 在其整个产品线中都是相似的。请参阅本页末尾的 API 文档链接。

要使用 Global Cache 设备的数字输入（二进制传感器）和继电器（开关）功能，您需要使用 [gc100 集成](/home-assistant/integrations/gc100) 及其相关平台。

要在您的安装中使用 iTach 遥控器，您需要知道设备的 Pronto 十六进制格式的 IR 命令，并将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
remote:
  - platform: itach
    host: "192.168.1.70"
    mac: "000C1E023FDC"
    devices:
      - name: TV
        connaddr: 2
        ir_count: 3
        commands:
          - name: "ON"
            data: "0000 006D 0000 0022 00AC 00AC 0015 0040 0015 0040 0015 0040 0015 0015 0015 0015 0015 0015 0015 0015 0015 0015 0015 0040 0015 0040 0015 0040 0015 0015 0015 0015 0015 0015 0015 0015 0015 0015 0015 0040 0015 0015 0015 0015 0015 0040 0015 0040 0015 0015 0015 0015 0015 0040 0015 0015 0015 0040 0015 0040 0015 0015 0015 0015 0015 0040 0015 0040 0015 0015 0015 0689"
          - name: "OFF"
            data: "0000 006D 0000 0022 00AC 00AC 0015 0040 0015 0040 0015 0040 0015 0015 0015 0015 0015 0015 0015 0015 0015 0015 0015 0040 0015 0040 0015 0040 0015 0015 0015 0015 0015 0015 0015 0015 0015 0015 0015 0015 0015 0015 0015 0015 0015 0040 0015 0040 0015 0015 0015 0015 0015 0040 0015 0040 0015 0040 0015 0040 0015 0015 0015 0015 0015 0040 0015 0040 0015 0015 0015 0689"
```

```yaml
host:
  description: iTach 的 IP 地址。不支持解析主机名，因此必须是字面 IP 地址。
  required: true
  type: string
mac:
  description: "iTach 的 MAC 地址，格式为 12 位大写十六进制数字，无分隔符，例如 `000C1E023FDC`。设置后，集成会使用 iTach 的发现信标来检查连接，在连接断开后重新连接，并在 IP 发生变化时重新连接到 iTach 的新地址。如果不设置，只有在命令失败后才会重新建立断开的连接，因此 iTach 重启或网络断开后发送的第一条命令会丢失。带冒号或小写的 MAC 地址永远不会与信标匹配，效果与不设置相同。"
  required: false
  type: string
port:
  description: iTach 的端口。
  required: false
  default: 4998
  type: integer
devices:
  description: 由 iTach 控制的设备。
  required: true
  type: list
  keys:
    name:
      description: 设备名称。
      required: true
      type: string
    modaddr:
      description: IR 发射器的 iTach 模块地址。
      required: false
      default: 1
      type: integer
    connaddr:
      description: IR 发射器的 iTach 连接位置。（注意 connaddr 是一个容易误导的标签。不要在此处填写连接地址。从技术上讲，连接地址是模块地址与连接位置的组合。）
      required: true
      type: integer
    ir_count:
      description: 单次发送命令时命令载荷重复的次数。
      required: false
      default: 1
      type: integer
    commands:
      description: 可发送到设备的命令。
      required: true
      type: list
      keys:
        name:
          description: 命令名称。
          required: true
          type: string
        data:
          description: 十六进制命令数据。
          required: true
          type: string
```

您可以在 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/) 中使用 `remote.send_command` 动作调用该集成：`{ "entity_id":"remote.tv", "command":"menu" }`

注意：Global Cache 设备要求使用其自身格式的 "sendir..." 数据。此集成会将十六进制代码转换为 Global Cache IR 格式。

API 文档：

- [iTach](https://www.globalcache.com/files/docs/API-iTach.pdf)
- [GC-100](https://www.globalcache.com/files/docs/API-GC-100.pdf)

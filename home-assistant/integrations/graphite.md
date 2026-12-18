> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Graphite

**Graphite** 集成 会记录所有事件和状态变化，并将数据传送到 [graphite](http://graphiteapp.org/) 实例。

要启用此 集成，请在您的 `configuration.yaml` 文件中添加以下几行。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。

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
